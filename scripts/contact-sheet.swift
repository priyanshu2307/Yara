// Contact sheet for reviewing processed photos: swift scripts/contact-sheet.swift out.jpg <images...>
import Foundation; import CoreGraphics; import ImageIO; import UniformTypeIdentifiers; import CoreText
let a = CommandLine.arguments; let out = a[1]; let files = Array(a[2...])
let cols = 8, cell = 220, rows = max(1, (files.count + cols - 1) / cols)
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
let c = CGContext(data: nil, width: cols * cell, height: rows * cell, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
c.setFillColor(CGColor(red: 1, green: 0, blue: 1, alpha: 1)); c.fill(CGRect(x: 0, y: 0, width: cols * cell, height: rows * cell))
for (i, f) in files.enumerated() {
  guard let s = CGImageSourceCreateWithURL(URL(fileURLWithPath: f) as CFURL, nil), let im = CGImageSourceCreateImageAtIndex(s, 0, nil) else { continue }
  let x = (i % cols) * cell, y = (rows - 1 - i / cols) * cell; let sc = Double(cell - 8) / Double(max(im.width, im.height))
  let w = Double(im.width) * sc, h = Double(im.height) * sc
  c.draw(im, in: CGRect(x: Double(x) + 4 + (Double(cell - 8) - w) / 2, y: Double(y) + 4 + (Double(cell - 8) - h) / 2, width: w, height: h))
  let str = NSAttributedString(string: "\(i + 1)", attributes: [NSAttributedString.Key(kCTFontAttributeName as String): CTFontCreateWithName("Helvetica-Bold" as CFString, 22, nil), NSAttributedString.Key(kCTForegroundColorAttributeName as String): CGColor(red: 1, green: 0, blue: 0, alpha: 1)])
  c.textPosition = CGPoint(x: x + 8, y: y + cell - 28); CTLineDraw(CTLineCreateWithAttributedString(str), c) }
let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: out) as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(d, c.makeImage()!, [kCGImageDestinationLossyCompressionQuality: 0.8] as CFDictionary); CGImageDestinationFinalize(d)
