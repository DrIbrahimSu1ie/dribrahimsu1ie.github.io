"""Prepare a branded downloadable derivative; never overwrite source assets.
Use privately before committing only the derivative to a public website.
pip install pymupdf pillow openpyxl
"""
import argparse
import csv
import datetime
import io
import os
from pathlib import Path
import re
import shutil
import tempfile
import zipfile

OWNER = "Dr. Ibrahim El-Sayed"
SITE = "Automotive Business Analytics"
URL = "https://dribrahimsu1ie.github.io/"
YEAR = datetime.date.today().year

def identity(mode):
    if mode == "owner":
        return OWNER, URL, f"Copyright {YEAR} {OWNER}. All rights reserved."
    if mode == "site-only":
        return SITE, URL, "Published here. Original authors retain their rights."
    raise ValueError("Unknown attribution mode")

def pdf(src, dst, lines):
    import fitz
    with fitz.open(src) as doc:
        if doc.needs_pass or doc.get_sigflags() > 0:
            raise ValueError("Encrypted or signed PDF: do not modify; request an approved copy.")
        for page in doc:
            w,h=page.rect.width,page.rect.height
            if page.get_links() or list(page.annots() or []) or list(page.widgets() or []):
                raise ValueError("Interactive or annotated PDF: review and prepare an approved publication derivative manually.")
            if min(w,h)<100:
                raise ValueError("PDF page too small for legible attribution.")
            # Draw a transparent diagonal name; a small footer remains part of the PDF.
            fs=min(24,w/(len(lines[0])*.58))
            text_w=fitz.get_text_length(lines[0],fontname="helv",fontsize=fs)
            c=fitz.Point(w/2,h/2)
            page.insert_text(fitz.Point(c.x-text_w/2,c.y),lines[0],
                fontsize=fs,color=(.19,.33,.43),fill_opacity=.16,
                morph=(c,fitz.Matrix(25)),overlay=True)
            # Put footer on an added band: no content is obscured or cropped.
            # Rebuild the page into a slightly taller output below instead of
            # placing the footer over source data.
        with fitz.open() as out:
            for i,p in enumerate(doc):
                rect=p.rect
                band=max(32,min(44,rect.width*.07))
                q=out.new_page(width=rect.width,height=rect.height+band)
                q.show_pdf_page(fitz.Rect(0,0,rect.width,rect.height),doc,i)
                font=min(8,(rect.width-12)/(max(len(x) for x in lines)*.56))
                if font<5: raise ValueError("PDF page too narrow for footer.")
                for j,line in enumerate(lines):
                    q.insert_textbox(fitz.Rect(5,rect.height+2+j*band/3,rect.width-5,rect.height+2+(j+1)*band/3),
                        line,fontsize=font,color=(.19,.33,.43),align=1)
            # This is a publication derivative, not a replacement for an interactive PDF.
            out.set_metadata({**doc.metadata,"producer":"Automotive Business Analytics — publication derivative","subject":" | ".join(lines)})
            out.save(dst,garbage=4,deflate=True)

def raster(src,dst,lines):
    from PIL import Image, ImageDraw, ImageFont, ImageOps
    with Image.open(src) as raw:
        if getattr(raw,"n_frames",1)!=1: raise ValueError("Animated image not supported.")
        im=ImageOps.exif_transpose(raw).convert("RGBA")
    w,h=im.size
    if min(w,h)<100: raise ValueError("Image too small for legible attribution.")
    def font(size):
        try: return ImageFont.truetype("DejaVuSans.ttf",size)
        except OSError: return ImageFont.load_default()
    def fit(text,size):
        while size>8 and font(size).getlength(text)>w-20:size-=1
        return font(size)
    mark_font=fit(lines[0],max(12,min(68,w//13)))
    layer=Image.new("RGBA",(w,h))
    d=ImageDraw.Draw(layer)
    d.text((w/2,h/2),lines[0],font=mark_font,anchor="mm",fill=(49,85,109,86),stroke_width=1,stroke_fill=(255,255,255,110))
    layer=layer.rotate(20,resample=Image.Resampling.BICUBIC,center=(w/2,h/2))
    im=Image.alpha_composite(im,layer)
    fs=max(9,min(18,w//45)); lh=fs+5
    result=Image.new("RGBA",(w,h+3*lh+10),(239,246,249,255))
    result.paste(im,(0,0),im)
    draw=ImageDraw.Draw(result)
    for i,line in enumerate(lines):
        f=fit(line,fs)
        draw.text((w/2,h+5+i*lh),line,font=f,anchor="mt",fill=(23,48,71,255))
    ext=dst.suffix.lower()
    if ext in {".jpg",".jpeg"}: result.convert("RGB").save(dst,quality=95,subsampling=0)
    else: result.save(dst)

def csv_report(src,dst,lines):
    # For human-readable reports. Original records and encoding payload are
    # unchanged; the leading attribution rows are additional report metadata.
    data=src.read_bytes()
    bom=b"\xef\xbb\xbf"
    if data.startswith(bom): data=data[len(bom):]
    data.decode("utf-8",errors="strict") # fail on ambiguous encoding
    f=io.StringIO(newline="")
    writer=csv.writer(f)
    writer.writerows([["Attribution",lines[0]],["Website",lines[1]],["Rights",lines[2]],[]])
    dst.write_bytes(bom+f.getvalue().encode("utf-8")+data)

def workbook(src,dst,lines):
    # Complex workbooks may lose features in third-party serializers: reject
    # rather than risk changing charts, pivots, macros or special objects.
    from openpyxl import load_workbook
    with zipfile.ZipFile(src) as z:
        forbidden=("xl/drawings/","xl/charts/","xl/pivot","xl/slicer","xl/externalLinks/","xl/activeX/","xl/embeddings/","xl/vbaProject","customXml/","xl/queryTables/","xl/connections","xl/threadedComments/","_xmlsignatures/","xl/calcChain","xl/richData/")
        if any(n.startswith(forbidden) for n in z.namelist()):
            raise ValueError("Complex or signed Excel workbook: automatic editing refused; publish a branded PDF or obtain an approved custom export.")
    book=load_workbook(src,data_only=False)
    def snapshot(b):
        return {s.title:{c.coordinate:(c.value,c.data_type) for row in s.iter_rows() for c in row if c.value is not None} for s in b.worksheets}
    before=snapshot(book)
    if "Publication Rights" in book.sheetnames:
        raise ValueError("Publication Rights sheet already exists; review manually.")
    rights=book.create_sheet("Publication Rights")
    for row in [["Attribution",lines[0]],["Website",lines[1]],["Rights",lines[2]]]:rights.append(row)
    rights.column_dimensions["A"].width=20
    rights.column_dimensions["B"].width=95
    # Footer printed on existing sheets without changing their cells or formulas.
    for sheet in book.worksheets:
        sheet.oddFooter.center.text=lines[0]+" | "+lines[1]
        sheet.oddFooter.center.size=8
        sheet.oddFooter.right.text=lines[2]
        sheet.oddFooter.right.size=7
    book.save(dst)
    check=load_workbook(dst,data_only=False)
    after=snapshot(check)
    if any(after.get(name)!=cells for name,cells in before.items()):
        raise ValueError("Workbook cell or formula integrity check failed.")

def brand(src,dst,mode):
    src,dst=Path(src).resolve(),Path(dst).resolve()
    if not src.is_file():raise ValueError("Source file not found.")
    if src==dst or dst.exists():raise ValueError("Output must be a new separate file; no overwrites.")
    if src.suffix.lower()!=dst.suffix.lower():raise ValueError("Use the same file type for source and output.")
    dst.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=dst.parent) as td:
        temp=Path(td)/dst.name
        if mode=="preserve":shutil.copyfile(src,temp)
        else:
            lines=identity(mode)
            ext=src.suffix.lower()
            if ext==".pdf":pdf(src,temp,lines)
            elif ext in {".png",".jpg",".jpeg",".webp"}:raster(src,temp,lines)
            elif ext==".csv":csv_report(src,temp,lines)
            elif ext==".xlsx":workbook(src,temp,lines)
            else:raise ValueError("Unsupported format: prepare and inspect a branded derivative or use explicit preserve mode with author approval.")
        # Avoid clobbering a file created during processing.
        with temp.open("rb") as r,dst.open("xb") as w:shutil.copyfileobj(r,w)
    return dst

if __name__=="__main__":
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("source",type=Path)
    ap.add_argument("output",type=Path)
    ap.add_argument("--mode",choices=["owner","site-only","preserve"],default="owner")
    a=ap.parse_args()
    try: print(brand(a.source,a.output,a.mode))
    except Exception as exc: ap.exit(1,"Not published: "+str(exc)+"\n")
