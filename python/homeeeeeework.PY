#1
N = int(input())
array = list(map(int, input().split()))
even_count = sum(1 for num in array if num % 2 == 0)
print(even_count)

#2
N = int(input())
array = list(map(int, input().split()))
odd_sum = 0
for num in array:
    if num % 2 != 0:
        odd_sum += num
print(odd_sum)

#3
N = int(input())
array = list(map(int, input().split()))
even_sum = 0
for num in array:
    if num % 2 == 0:
        even_sum += num
print(even_sum)

#4
N = int(input())
array = list(map(int, input().split()))
odd_numbers = [num for num in array if num % 2 != 0]
print(" ".join(map(str, odd_numbers)))

#5
N = int(input())
array = list(map(int, input().split()))
even_numbers = [num for num in array if num % 2 == 0]
print(" ".join(map(str, even_numbers)))