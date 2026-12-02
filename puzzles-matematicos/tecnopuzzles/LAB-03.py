import calendar
from datetime import date
for a in range(1600,2000):
    assert sum(calendar.isleap(y) for y in range(a,a+400))==97
assert 146097%7==0
print(97,146097,146097//7)
