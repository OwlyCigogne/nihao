import sys, math
from PyQt6.QtGui import *
from PyQt6.QtCore import *
from PyQt6.QtSvg import QSvgRenderer
app = QGuiApplication(['x', '-platform', 'offscreen'])
D, POL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
fam = QFontDatabase.applicationFontFamilies(QFontDatabase.addApplicationFont(POL + '/LilitaOne-Regular.ttf'))[0]
LINE = QColor('#082028')

def texte(p, s, x, y, taille, couleur, angle=0, trait=10, ombre=6, famille=None, gras=False):
    f = QFont(famille or fam); f.setPixelSize(taille); f.setBold(gras)
    path = QPainterPath(); path.addText(0, 0, f, s)
    p.save(); p.translate(x, y); p.rotate(angle)
    pen = QPen(LINE, trait * 2, Qt.PenStyle.SolidLine, Qt.PenCapStyle.RoundCap, Qt.PenJoinStyle.RoundJoin)
    if ombre:
        p.save(); p.translate(0, ombre); p.strokePath(path, pen); p.fillPath(path, LINE); p.restore()
    if trait: p.strokePath(path, pen)
    p.fillPath(path, QColor(couleur)); p.restore()
    return QFontMetricsF(f).horizontalAdvance(s)

def scene(p):
    QSvgRenderer(D + '/scene.svg').render(p, QRectF(0, 0, 1200, 630))
    x = 92
    for c, col, a, dy in zip('Nihao', ['#ff6b4a', '#ffc53d', '#6fdc94', '#6fc4ff', '#ff9db0'], [-7, 5, -4, 5, -5], [0, 5, 0, 5, 0]):
        w = texte(p, c, x, 250 + dy, 190, col, a, 11, 9)
        x += w + 6
    # le sceau 你好 (le rectangle rouge est dans scene.svg)
    p.save(); p.translate(612, 104); p.rotate(6)
    f = QFont(QFontDatabase.applicationFontFamilies(QFontDatabase.addApplicationFont('C:/Windows/Fonts/msyhbd.ttc'))[0]); f.setPixelSize(52); f.setBold(True); p.setFont(f); p.setPen(QColor('#fff3d9'))
    p.drawText(QRectF(0, 6, 74, 62), Qt.AlignmentFlag.AlignCenter, '你'); p.drawText(QRectF(0, 64, 74, 62), Qt.AlignmentFlag.AlignCenter, '好')
    p.restore()
    texte(p, 'Apprendre le chinois, pas à pas', 98, 352, 46, '#fff6e4', 0, 6, 5)
    return x

im = QImage(1200, 630, QImage.Format.Format_RGB32); im.fill(0)
p = QPainter(im); p.setRenderHint(QPainter.RenderHint.Antialiasing); p.setRenderHint(QPainter.RenderHint.TextAntialiasing)
print('fin du logo', scene(p)); p.end(); im.save(OUT + '/partage.png')

# icône d'écran d'accueil : la brioche sur le ciel du soir
for taille in (180, 512):
    ic = QImage(taille, taille, QImage.Format.Format_RGB32)
    p = QPainter(ic); p.setRenderHint(QPainter.RenderHint.Antialiasing)
    g = QLinearGradient(0, 0, 0, taille); g.setColorAt(0, QColor('#0f3a4a')); g.setColorAt(.55, QColor('#54395f')); g.setColorAt(1, QColor('#d9493f'))
    p.fillRect(0, 0, taille, taille, g)
    k = taille / 180
    p.setBrush(QColor('#ffe6a8')); p.setPen(Qt.PenStyle.NoPen); p.drawEllipse(QPointF(138 * k, 40 * k), 22 * k, 22 * k)
    QSvgRenderer(D + '/bao.svg').render(p, QRectF(26 * k, 22 * k, 128 * k, 154 * k))
    p.end(); ic.save(OUT + '/icone-%d.png' % taille)
print('ok')
