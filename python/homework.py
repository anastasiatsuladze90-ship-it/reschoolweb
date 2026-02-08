
time =int(input("romeli saatia:"))
print(type(time))
if time < 12:
     print("dila mshvidobisa")
elif 12 <= time <=18:
    print("dge mshvidobisa")
    
else:
    print("sagamo mshvidobisa")
    
    
    
qula =int(input("chaweret tqveni qula:")) 

if qula <= 90:
    print("A")
elif qula <= 80:
    print("B")
elif qula <= 70:
    print("C")
elif qula <= 60:
    print("D")
elif qula <= 50:
    print("E")
else:
    print("F")
    
    
number =int(input("chaweret ricxvi:"))
print(type(number))
if number % 2==0:
    print("luwia")
else:
    print("kentia")