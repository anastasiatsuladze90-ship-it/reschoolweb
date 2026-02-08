import tkinter

def click():
    print("button clicked")
    
window = tkinter.Tk()

window.title("our first app")
window.geometry("400x500")

label_one = tkinter.Label(window,text="calculator",font=("arial",20,"bold"))
label_one.pack(pady=10)

button_one = tkinter.Button(window, text="click!", command=click)
button_one.pack()

input_one = tkinter.Entry()
input_one.pack()

def getInputValue():
    print(input_one.get())

button_two = tkinter.Button(window, text="print", command=getInputValue)
button_two.pack()

window.mainloop()