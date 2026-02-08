n = int(input())
arr = list(map(int, input().split()))

count = 0
for i in arr:
    if i % 2 == 0:
        count += 1
print(count)
#1





n = int(input())
arr = list(map(int,input().split))

count = 0
for i in arr:
    if i % 2 == 1:
        count += i
print(count)
#2




N = int(input())
arr = list(map(int, input().split()))

even_sum = 0
for num in arr:
    if num % 2 == 0:
        even_sum += num

print(even_sum)
#3


N = int(input())  
arr = list(map(int, input().split()))  

for num in arr:  
    if num % 2 == 1:  
        print(num, end=" ")
#4








