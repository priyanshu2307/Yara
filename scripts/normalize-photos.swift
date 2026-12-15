// Product photo normalizer for the website's listing cards.
// Usage: swiftc -O -o /tmp/normalize scripts/normalize-photos.swift && /tmp/normalize <outDir> <image files...>
//   FORCE_CUTOUT=handle1,handle2 forces a background cutout for photos whose backdrop is pale grey.
// Output: <outDir>/<name>.jpg, 1600x1600 white square, piece centered at ~74% of the frame.
// White-background photos are trimmed and re-centered; others are cut out with the macOS Vision
// subject mask and placed on white with a soft shadow.
import Foundation; import CoreGraphics; import ImageIO; import UniformTypeIdentifiers; import Vision; import CoreImage
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
func load(_ p: String) -> CGImage? { guard let s = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil) else { return nil }; return CGImageSourceCreateImageAtIndex(s, 0, nil) }
func rgba(_ im: CGImage) -> (UnsafeMutablePointer<UInt8>, Int, Int) {
  let w = im.width, h = im.height; let buf = UnsafeMutablePointer<UInt8>.allocate(capacity: w * h * 4)
  let c = CGContext(data: buf, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
  c.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1)); c.fill(CGRect(x: 0, y: 0, width: w, height: h)); c.draw(im, in: CGRect(x: 0, y: 0, width: w, height: h))
  return (buf, w, h) }
func borderIsWhite(_ b: UnsafeMutablePointer<UInt8>, _ w: Int, _ h: Int) -> Bool {
  var n = 0, white = 0
  func px(_ x: Int, _ y: Int) { let i = (y * w + x) * 4; n += 1; if b[i] >= 238 && b[i+1] >= 238 && b[i+2] >= 238 { white += 1 } }
  for x in stride(from: 0, to: w, by: 4) { px(x, 0); px(x, h-1); px(x, 2); px(x, h-3) }
  for y in stride(from: 0, to: h, by: 4) { px(0, y); px(w-1, y); px(2, y); px(w-3, y) }
  return Double(white) / Double(n) > 0.9 }
func bboxNonWhite(_ b: UnsafeMutablePointer<UInt8>, _ w: Int, _ h: Int, _ thr: UInt8) -> CGRect? {
  var cols = [Int](repeating: 0, count: w), rows = [Int](repeating: 0, count: h)
  for y in 0..<h { for x in 0..<w { let i = (y * w + x) * 4; if b[i] < thr || b[i+1] < thr || b[i+2] < thr { cols[x] += 1; rows[y] += 1 } } }
  let cmin = max(3, h / 400), rmin = max(3, w / 400)
  guard let x0 = cols.firstIndex(where: { $0 >= cmin }), let x1 = cols.lastIndex(where: { $0 >= cmin }),
        let y0 = rows.firstIndex(where: { $0 >= rmin }), let y1 = rows.lastIndex(where: { $0 >= rmin }) else { return nil }
  return CGRect(x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1) }
func greyFraction(_ b: UnsafeMutablePointer<UInt8>, _ w: Int, _ r: CGRect) -> Double {
  var n = 0, g = 0
  for y in stride(from: Int(r.minY), to: Int(r.maxY), by: 3) { for x in stride(from: Int(r.minX), to: Int(r.maxX), by: 3) {
    let i = (y * w + x) * 4; let mx = max(b[i], b[i+1], b[i+2]), mn = min(b[i], b[i+1], b[i+2]); n += 1
    if mn >= 190 && mx <= 236 && mx - mn <= 12 { g += 1 } } }
  return n == 0 ? 0 : Double(g) / Double(n) }
func cutout(_ im: CGImage) -> CGImage? {
  let req = VNGenerateForegroundInstanceMaskRequest(); let h = VNImageRequestHandler(cgImage: im)
  do { try h.perform([req]); guard let r = req.results?.first else { return nil }
    let pb = try r.generateMaskedImage(ofInstances: r.allInstances, from: h, croppedToInstancesExtent: true)
    let ci = CIImage(cvPixelBuffer: pb); return CIContext().createCGImage(ci, from: ci.extent, format: .RGBA8, colorSpace: cs) } catch { return nil } }
let force = Set((ProcessInfo.processInfo.environment["FORCE_CUTOUT"] ?? "").split(separator: ",").map(String.init))
let a = CommandLine.arguments; let outDir = a[1]; let N = 1600.0, box = N * 0.74
for f in a[2...] {
  guard let im = load(f) else { print("FAIL load \(f)"); continue }
  let name = URL(fileURLWithPath: f).deletingPathExtension().lastPathComponent
  let (b, w, h) = rgba(im); let white = borderIsWhite(b, w, h)
  var piece: CGImage; var mode: String; var shadow = false
  if !force.contains(name), white, let bb = bboxNonWhite(b, w, h, UInt8(ProcessInfo.processInfo.environment["TRIM_THRESHOLD"] ?? "236") ?? 236), greyFraction(b, w, bb) < 0.35 { piece = im.cropping(to: bb)!; mode = "trim" }
  else if let c = cutout(im) { piece = c; mode = "cutout"; shadow = true }
  else { piece = im; mode = "pad" }
  b.deallocate()
  let ctx = CGContext(data: nil, width: Int(N), height: Int(N), bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
  ctx.interpolationQuality = .high; ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: N, height: N))
  let s = min(box / Double(piece.width), box / Double(piece.height)); let pw = Double(piece.width) * s, ph = Double(piece.height) * s
  if shadow { ctx.setShadow(offset: CGSize(width: 0, height: -18), blur: 40, color: CGColor(red: 0, green: 0, blue: 0, alpha: 0.18)) }
  ctx.draw(piece, in: CGRect(x: (N - pw) / 2, y: (N - ph) / 2, width: pw, height: ph))
  let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: "\(outDir)/\(name).jpg") as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(d, ctx.makeImage()!, [kCGImageDestinationLossyCompressionQuality: 0.88] as CFDictionary); CGImageDestinationFinalize(d)
  print(mode, name) }
