fruit_set = { 'apple', 'banana', 'cherry'}
fruit_set.add('orange')
fruit_set.remove('banana') 
print(fruit_set)




set_A = { 1, 2, 3, 4, 5}
set_B = { 4, 5, 6, 7, 8}

print(set_A & set_B)
print(set_A | set_B)
print(set_A - set_B)




set_B = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
num = int(input('ricxvi: '))
if num in set_B:
    print(True)
else:
    print(False)




student_info = {
    "name": "david",
    "age": 14,
    "grade": "8th"
}

print(student_info["name"])
student_info["school"] = "Reschool"
print(student_info)



