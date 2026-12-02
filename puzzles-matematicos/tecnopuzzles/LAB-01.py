from fractions import Fraction as F
for x in range(-20,21):
    assert F(5*x+35,5)-x == 7
    assert F(2*(x+9)-6,2)-x == 6
    assert F(4*x+44,4)-x == 11
    assert 3*(3*x+8)+8 == 9*x+32
print("Quatro identidades verificadas em 41 entradas.")
