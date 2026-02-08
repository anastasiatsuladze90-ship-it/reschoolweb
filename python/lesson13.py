#value = input ("sityvebi shemoiyvane mdzimeebit: ")
#print(value)
#print(value.split(","))


# value = input("ricxvebi:")
# new_value = list(map(int,value))


# print(value)
# print(new_value)
# print(sum(new_value))


value = [1,2,3,4,5,6,7,8]
new_value = list(filter(lambda x: x % 2 != 1, value))
print(new_value)