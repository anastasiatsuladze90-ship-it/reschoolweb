#arr = [[1,2],[3,4],[5,6]]
#print(arr[0][1])

#for i in arr:
   # for j in i:
       # print(j, end=' ')
    #print()
    
array, num = map(int,input().split())

#print(array, num)
#print(type(array), type(num))

created_array =[[num for _ in range(array)] for _ in range(array)]
#print(created_array)
for i in created_array:
    for j in i:
        print(j, end=' ')
    print()