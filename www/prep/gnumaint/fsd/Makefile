SHELL = /bin/sh
TEXI2DVI = texi2dvi
TEXI2PDF = texi2pdf
MAKEINFO = makeinfo

A4_FLAGS = -t @afourpaper
LETTER_FLAGS =

.PHONY: clean info all

all: info

info: fsd-schema.info

fsd-schema.info: fsd-schema.texi
	$(MAKEINFO) $<

clean:
	rm -f *.aux
	rm -f *.cp
	rm -f *.cps
	rm -f *.dvi
	rm -f *.fn
	rm -f *.info
	rm -f *.ky
	rm -f *.log
	rm -f *.pdf
	rm -f *.pg
	rm -f *.toc
	rm -f *.tp
	rm -f *.vr
	rm -f fsd-schema.txt
