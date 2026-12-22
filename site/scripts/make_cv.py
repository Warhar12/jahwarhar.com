import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, ListFlowable, ListItem, KeepTogether
out=sys.argv[1]
TEAL=colors.HexColor('#0F766E'); INK=colors.HexColor('#16232A'); MUTE=colors.HexColor('#4B5B63')
H=ParagraphStyle('H',fontName='Helvetica-Bold',fontSize=20,leading=24,textColor=INK)
SUB=ParagraphStyle('S',fontName='Helvetica',fontSize=10.5,leading=14,textColor=MUTE)
SEC=ParagraphStyle('Sec',fontName='Helvetica-Bold',fontSize=11,leading=14,textColor=TEAL,spaceBefore=10,spaceAfter=3)
B=ParagraphStyle('B',fontName='Helvetica',fontSize=9.6,leading=13,textColor=INK)
BS=ParagraphStyle('BS',parent=B,textColor=MUTE,fontSize=9)
def sec(t): return [Paragraph(t.upper(),SEC),HRFlowable(width='100%',thickness=0.6,color=TEAL,spaceAfter=4)]
def bl(items): return ListFlowable([ListItem(Paragraph(i,B),leftIndent=10,value='•') for i in items],bulletType='bullet',start='•',leftIndent=10,bulletFontSize=8,bulletColor=TEAL)
s=[]
s+= [Paragraph('Dr. Jahwarhar Izuan Abdul Rashid',H),Spacer(1,3),
 Paragraph('Senior Lecturer &amp; Researcher · Deputy Dean (Academic &amp; Undergraduate)<br/>Department of Chemistry &amp; Biology, Centre for Defence Foundation Studies, Universiti Pertahanan Nasional Malaysia (UPNM), Kem Sungai Besi, 57000 Kuala Lumpur, Malaysia',SUB),Spacer(1,3),
 Paragraph('jahwarhar@upnm.edu.my · jahwarhar.com · ORCID 0000-0002-2071-4954 · Scopus 51764232100 · Web of Science J-1534-2019',BS)]
s+=sec('Profile')
s.append(Paragraph('Microbiologist by training working where microbiology, chemistry and data science meet. I build electrochemical and colorimetric biosensors for pathogens, chemical threats and health biomarkers, study the gut–brain axis in mood disorders, and apply machine learning and in silico design to biological data. My newest field is digital biology, which led to the MindaDx Wellness platform.',B))
s+=sec('Research areas')
s.append(bl(['<b>Microbiology:</b> bacterial and fungal identification, probiotics, fungal biofouling of naval coatings and military assets (CENTROP)',
 '<b>Biosensors:</b> nanomaterial electrochemical and colorimetric sensors for uric acid, cortisol, dengue virus DNA, <i>P. aeruginosa</i>, nerve-agent simulants and pesticides, including smartphone formats',
 '<b>Gut microbiome &amp; mental health:</b> gut and blood biomarkers in bipolar disorder and depression',
 '<b>Digital biology:</b> machine learning on biological data, aptamer design and molecular docking, digital health tools']))
s+=sec('Education')
s.append(bl(['PhD, Sensor Technology Engineering, Institute of Advanced Technology (ITMA), Universiti Putra Malaysia (2012–2016): silicon-nanowire biosensor for dengue virus detection',
 'MSc Microbiology, Universiti Kebangsaan Malaysia (2009–2012)',
 'BSc (Hons) Microbiology, Universiti Kebangsaan Malaysia (2005–2008)']))
s+=sec('Appointments')
s.append(bl(['Deputy Dean (Academic &amp; Undergraduate), Centre for Defence Foundation Studies, UPNM (from April 2026)',
 'Head, Department of Chemistry &amp; Biology, Centre for Defence Foundation Studies, UPNM (January 2025–April 2026)',
 'Senior Lecturer, UPNM (from August 2016); Tutor, then Lecturer, UPNM (2011–2016)',
 'Research Fellow, Centre of Tropicalisation (CENTROP), UPNM (from November 2023)',
 'Research Fellow, Matsumae International Foundation, Department of Applied Chemistry, Kyushu Institute of Technology, Japan (July–December 2025), host Prof. Shinobu Sato',
 'Acting Deputy Director of Postgraduate and Research, Centre for Defence Foundation Studies (March–August 2023)',
 'Editorial Board, Biosciences Biotechnology Research Asia (from 2019)']))
s+=sec('Research record (December 2026)')
s.append(bl(['69+ publications, reviews and book chapters; 1,497 citations, h-index 17, i10-index 23 (Google Scholar)',
 '20 research grants, 5 active, total allocation about RM2.48 million',
 'Postgraduate supervision: 1 PhD and 3 MSc graduated; 1 PhD and 2 MSc in progress',
 'MindaDx Wellness: prototype at TRL 5, patent application filed']))
s+=sec('Selected publications')
pubs=[('2026','Gut microbiota and its associations with lifestyle factors in bipolar and major depressive disorders: a preliminary analysis','Malaysian Journal of Medicine and Health Sciences','10.47836/mjmhs.v22i1.1475'),
('2026','An immunosensor utilizing reduced graphene oxide as a potential sensing material for cortisol detection','Journal of Defence Science Engineering &amp; Technology','10.58247/jdset-2026-0901-11'),
('2020','An electrochemical sensor based on gold nanoparticles-functionalized reduced graphene oxide screen printed electrode for the detection of pyocyanin biomarker in <i>Pseudomonas aeruginosa</i> infection','Materials Science and Engineering: C','10.1016/j.msec.2020.111625'),
('2020','A review on colorimetric methods for determination of organophosphate pesticides using gold and silver nanoparticles','Microchimica Acta','10.1007/s00604-019-3893-8'),
('2019','A review of current advances in the detection of organophosphorus chemical warfare agents based biosensor approaches','Sensing and Bio-Sensing Research','10.1016/j.sbsr.2019.100305'),
('2017','The strategies of DNA immobilization and hybridization detection mechanism in the construction of electrochemical DNA sensor: a review','Sensing and Bio-Sensing Research','10.1016/j.sbsr.2017.09.001')]
s.append(bl([f'{y}. {t}. <i>{j}</i>. doi:{d}' for y,t,j,d in pubs]))
s.append(Paragraph('Full list: jahwarhar.com/research and Google Scholar.',BS))
s+=sec('Awards and recognition')
s.append(bl(['18th Malaysian Fellow, Matsumae International Foundation, Japan (2025)',
 'Winner, #TelaahPensyarah, Ministry of Higher Education Malaysia (2026)',
 'Promising Academician Award, Universiti Kebangsaan Malaysia (2018)',
 'UPNM Rising Star Award, lecturer category (2007–2017)',
 'More than 21 awards at research and innovation expos']))
s+=sec('Service and teaching')
s.append(bl(['RakanKPT representative for UPNM, Ministry of Higher Education',
 'Teaching: Biology I &amp; II, Chemistry I &amp; II and Information Technology, Defence Foundation programme',
 'Science communication in Malay as “Dr J” (pen name warhar) on TikTok and Instagram']))
s+=sec('Research instruments')
s.append(Paragraph('PalmSens Sensit Smart and Sensit BT smartphone potentiostats; Oxford Nanopore MinION Mk1C portable sequencer.',B))
s.append(Spacer(1,8)); s.append(Paragraph('Updated December 2026 · jahwarhar.com',BS))
def foot(c,d):
    c.saveState(); c.setFont('Helvetica',8); c.setFillColor(MUTE); c.drawRightString(A4[0]-18*mm,10*mm,f'Jahwarhar Izuan Abdul Rashid · CV · page {d.page}'); c.restoreState()
doc=SimpleDocTemplate(out,pagesize=A4,leftMargin=18*mm,rightMargin=18*mm,topMargin=16*mm,bottomMargin=16*mm,title='CV — Dr. Jahwarhar Izuan Abdul Rashid',author='Jahwarhar Izuan Abdul Rashid')
doc.build(s,onFirstPage=foot,onLaterPages=foot)
