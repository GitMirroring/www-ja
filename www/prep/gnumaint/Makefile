# $Id: Makefile,v 1.65 2021/05/13 08:33:32 th_g Exp $
# Copyright 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015,
#  2019 Free Software Foundation, Inc.
#
# Copying and distribution of this file, with or without modification,
# are permitted in any medium without royalty provided the copyright
# notice and this notice are preserved.

ifeq ($(gw),)
gw := ../..
endif

default:

# when we want to remake all the .html on the web site,
# $(gw) being the www cvs checkout.
html-update html: pkgblurbs.txt
	gm generate logos html    >$(gw)/graphics/allgnupkgs.html
	gm generate manual html   >$(gw)/manual/allgnupkgs.html
	gm generate packages html >$(gw)/software/allgnupkgs.html
	gm generate oldpackages html >$(gw)/software/oldgnupkgs.html
	gm generate blurbs html   >$(gw)/server/home-pkgblurbs.html

html-diff:
	-cd $(gw) && cvs diff -u0 */allgnupkgs.html server/home-pkgblurbs.html

pkg-blurbs-html bhtml: pkgblurbs.txt
	gm generate blurbs html | tee ~/tmp/x.html

test-genlhtml ghtml:  # result included from www.gnu.org/graphics/manual.html
	gm generate logos html | tee ~/tmp/x.html

test-genmhtml mhtml:  # result included from www.gnu.org/manual/manual.html
	gm generate manual html | tee ~/tmp/x.html

test-genphtml phtml shtml:  # result included from www.gnu.org/software/software.html
	gm generate packages html | tee ~/tmp/x.html

test-genmaint maint:  # this function updates gnuorg/maintainers.bypkg
	gm generate maintainers bypackage

test-genemail email:
	gm generate email bypackage -o msg.1303 -p pkglist-cveauto.txt -t massmail-1303-cveauto.txt
	ls msg.1303/

email-stale-%:
	gm generate email bypackage -o msg.$* -p pkglist-stale-$*.txt -t massmail-$*-stale.txt
	ls msg.$*/

email-1201:
	gm generate email bypackage -o msg.1201 -p pkglist-fsfpackages.txt -t massmail-1201-copyright.txt
	ls msg.1201/

test-genemail-err:
	gm generate email bypackage  # should give error, missing args
test-genemail-help:
	gm generate email bypackage -h
fsfpackages.txt: copyright.list gm gm-read.pl gm-util.pl pkgblurbs.txt
	gm list copyrightfsf >$@

test-listfsf fsf:
	gm list copyrightfsf
	
test-listfsfnot fsfnot:
	gm list copyrightfsfnot

test-listpapers pap:
	gm list copyrightpapers
	
test-nophysical:
	gm list maintainers nophysical

test-listactivity stale:
	gm list packages activity

test-gplv3 gplv3:
	gm list packages gplv3
	
test-unanswered:
	gm list packages unanswered
	
test-checkactivity cact:
	gm check activityfile
	
test-checkfsf cfsf: gnupackages.txt
	gm check fsfcopyright

test-checkmaint cmaint: gnupackages.txt
	gm check maintainers

test-checkftp-upload cfu:
	gm check ftpupload

test-checkftp ftp:
	gm check ftplisting
	
test-checksv sv:
	gm check savannah

# 
creport: gnupackages.txt
	@printf "total "; gm generate maintainers bypackage \
	                  | grep ' - ' | grep -v ' (generic)' | wc -l
	@printf "fsf   "; gm list copyrightfsf 2>/dev/null | wc -l
#@printf "notfsf"; gm list copyrightfsfnot | wc -l
# the totals don't exactly match because of gm-utils.pl:skip_pkg_p,
# so don't bother showing.
	@$(MAKE) --no-print-directory cfsf
# just a dirty count of the various categories.
	@sed -n 's/^copyright-holder: fsf//p' gnupackages.txt \
	| sed 's/^-//' \
	| sort | uniq -c

#	| sed 's/-.*//' \

maint-field-check:
	sed 1,/`printf '\f'`/d maintainers \
	| sed s/#.*// | 
	| sed -n 's/^\([^ ]*\):.*/\1/p' \
	| sort | uniq -c | sort -n

test-listmaint:
	gnumaint list maintainers $(sep)
	gnumaint list maintainers package karl1test  $(sep)
	gnumaint list maintainers karl $(sep)
	
test-list-packages:
#	gnumaint list packages $(sep)
#	gnumaint list packages maintained $(sep)
#	gnumaint list packages unmaintained $(sep)
#	gnumaint list packages maintainer karl $(sep)
	gnumaint list packages maintainer arenn $(sep)

# 
# gnumaint (mail) and conversion.
# 
test-help:
	gnumaint help sendemail $(sep)
	gnumaint help list $(sep)
	gnumaint help $(sep)

test-rece:
#	gnumaint recemail </etc/issue
#	gnumaint recemail <testjunk1.msg
	gnumaint recemail <testgood1.msg
#	gnumaint recemail <testaddr+real.msg
#	gnumaint recemail <testaddrangle.msg
#	gnumaint recemail <testaddrcase.msg
#	gnumaint recemail <testaddrcomment.msg

sep = 2>&1 | dos2unix; true ------------------------------

test-send:
	gnumaint sendemail active $(sep)
	
test-activity-convert:
	mailtoname

test-maint-convert:
#	maintfileupgrade $(gorg)/maintainers | dos2unix
	maintfileupgrade m.src | dos2unix | tee m.new

# 
# Old txt files, now maintained as recfiles
pkgblurbs.txt: rec/pkgblurbs.rec
	gawk -f rec/pkgblurbs2txt.awk < $< > $@
gnupackages.txt: rec/gnupackages.rec
	gawk -f rec/gnupackages2txt.awk < $< > $@

# 
# From the good old days when the Directory was in CVS.
# 
#gnuorg = $(go)
#dircvs = $(HOME)/gnu/src/directory/CVS
#
## compare GNU package names in maintainers file and Free Software Directory.
#check-pkgnames: pkgnames.frommaint pkgnames.fromdir
#	comm -3 $^
#
## list of all packages derived from the maintainers file.
## (easier to parse from maintainers.bypkg, generated from maintainers).
#pkgnames.frommaint: $(gnuorg)/maintainers.bypkg
#	sed -e 's/#.*$$//' -e 's/ - .*$$//' $< | grep -v '(generic)' \
#	| sed '/^$$/d' | sort >$@
#
## list of all packages derived from the Free Software Directory.
#pkgnames.fromdir: gnufsd $(dircvs)/Entries
#	$< byname >$@
