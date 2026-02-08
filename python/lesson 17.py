from tkinter import *

window = Tk()
window.title("simple calculator")

inputField = Entry(window, width=40)
inputField.grid(row=0, column=0, columnspan=3)

def click():
    return

btn1 = Button(window, text=1, padx=40, pady=40,command=click)
btn2 = Button(window, text=2, padx=40, pady=40,command=click)
btn3 = Button(window, text=3, padx=40, pady=40,command=click)
btn1.grid(row=3,column=0)
btn2.grid(row=3,column=1)
btn3.grid(row=3,column=2)

btn4 = Button(window, text=4, padx=40, pady=40,command=click)
btn5 = Button(window, text=5, padx=40, pady=40,command=click)
btn6 = Button(window, text=6, padx=40, pady=40,command=click)
btn4.grid(row=2,column=0)
btn5.grid(row=2,column=1)
btn6.grid(row=2,column=2)

btn7 = Button(window, text=7, padx=40, pady=40,command=click)
btn8 = Button(window, text=8, padx=40, pady=40,command=click)
btn9 = Button(window, text=9, padx=40, pady=40,command=click)
btn7.grid(row=1,column=0)
btn8.grid(row=1,column=1)
btn9.grid(row=1,column=2)


btn0 = Button(window, text=0, padx=40, pady=40,command=click)
btn0.grid(row=4,column=0)

btnClear = Button(window, text="Clear",padx=77, pady=40, command=click)
btnClear.grid(row=4,column=1, columnspan=2)

btnAdd = Button(window, text="+",padx=39, pady=40, command=click)
btnAdd.grid(row=5,column=0)

btnEqual = Button(window, text="=",padx=86, pady=40, command=click)
btnEqual.grid(row=5,column=1, columnspan=2)


window.mainloop()