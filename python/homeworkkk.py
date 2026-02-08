from tkinter import *

def click(number):
    inputField.insert(END, str(number))

def clear():
    inputField.delete(0, END)

def operation(op):
    global first_num
    global math_op
    first_num = int(inputField.get())
    math_op = op
    inputField.delete(0, END)

def equal():
    second_num = int(inputField.get())
    inputField.delete(0, END)
    
    if math_op == "+":
        inputField.insert(0, first_num + second_num)
    elif math_op == "-":
        inputField.insert(0, first_num - second_num)
 
window = Tk()
window.title("Simple Calculator")

inputField = Entry(window, width=40)
inputField.grid(row=0, column=0, columnspan=4)

numbers = [
    (7, 1, 0), (8, 1, 1), (9, 1, 2),
    (4, 2, 0), (5, 2, 1), (6, 2, 2),
    (1, 3, 0), (2, 3, 1), (3, 3, 2),
    (0, 4, 0)
]

for num, r, c in numbers:
    Button(window, text=str(num), padx=40, pady=40, command=lambda n=num: click(n)).grid(row=r, column=c)    

Button(window, text="Clear", padx=77, pady=40, command=clear).grid(row=4, column=1, columnspan=2)
Button(window, text="+", padx=40, pady=40, command=lambda: operation("+")).grid(row=5, column=0)
Button(window, text="-", padx=40, pady=40, command=lambda: operation("-")).grid(row=5, column=1)
Button(window, text="=", padx=40, pady=40, command=equal).grid(row=5, column=2)

window.mainloop()

