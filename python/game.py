import tkinter as tk
from tkinter import messagebox

# ფანჯრის შექმნა
root = tk.Tk()
root.title("Tic-Tac-Toe")

# მოთამაშეების მონიტორინგი
current_player = "X"

# თამაში დაფა
buttons = [[None, None, None] for _ in range(3)]

# შედეგის გადამოწმება
def check_winner():
    # რიგები და სვეტები
    for i in range(3):
        if buttons[i][0]['text'] == buttons[i][1]['text'] == buttons[i][2]['text'] != "":
            return buttons[i][0]['text']
        if buttons[0][i]['text'] == buttons[1][i]['text'] == buttons[2][i]['text'] != "":
            return buttons[0][i]['text']
    
    # დიაგონალები
    if buttons[0][0]['text'] == buttons[1][1]['text'] == buttons[2][2]['text'] != "":
        return buttons[0][0]['text']
    if buttons[0][2]['text'] == buttons[1][1]['text'] == buttons[2][0]['text'] != "":
        return buttons[0][2]['text']
    
    # მოიგო თუ არა ვიღაც
    for row in buttons:
        for button in row:
            if button['text'] == "":
                return None
    return "Tie"

# კალათბურთის მარცხენა განლაგება
def button_click(i, j):
    global current_player
    if buttons[i][j]['text'] == "":
        buttons[i][j].config(text=current_player)
        
        winner = check_winner()
        
        if winner:
            if winner == "Tie":
                messagebox.showinfo("Game Over", "It's a tie!")
            else:
                messagebox.showinfo("Game Over", f"Player {winner} wins!")
            reset_game()
        else:
            current_player = "O" if current_player == "X" else "X"

# თამაში დაფის თავიდან დაწყება
def reset_game():
    global current_player
    current_player = "X"
    for row in buttons:
        for button in row:
            button.config(text="")

# დაფის შექმნა
for i in range(3):
    for j in range(3):
        buttons[i][j] = tk.Button(root, text="", width=10, height=3,
                                  font=("Arial", 24), command=lambda i=i, j=j: button_click(i, j))
        buttons[i][j].grid(row=i, column=j)

# ახალი თამაში
reset_button = tk.Button(root, text="Restart Game", font=("Arial", 14), command=reset_game)
reset_button.grid(row=3, column=0, columnspan=3)

# main loop-ის დაწყება
root.mainloop()
