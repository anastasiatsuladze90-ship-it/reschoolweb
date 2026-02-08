for i in range(1, 21):
    if i % 2 == 0:
        print(i)
        
        

correct_password = "python"
guess = ""

while correct_password != guess:
    guess = input("ჩაწერე პაროლი: ")
    
if guess == correct_password:
    print("პაროლი სწორია")
else:  
    print("პაროლი არასწორია")
    
    
    
    