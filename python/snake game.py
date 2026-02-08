import tkinter as tk
import random

class SnakeGame:
    def __init__(self, master):
        self.master = master
        self.master.title("Snake Game")

        self.canvas = tk.Canvas(self.master, width=600, height=400, bg="black")
        self.canvas.pack()

        self.snake = [(100, 100), (90, 100), (80, 100)]
        self.snake_dir = "Right"
        self.food = None
        self.running = True

        self.create_food()
        self.update_snake()

        self.master.bind("<KeyPress>", self.change_direction)

        self.restart_button = tk.Button(self.master, text="Restart", command=self.restart_game)
        self.restart_button.pack()

        self.run_game()

    def update_snake(self):
        self.canvas.delete("snake")
        for segment in self.snake:
            self.canvas.create_rectangle(segment[0], segment[1], segment[0] + 10, segment[1] + 10, fill="green", tags="snake")

    def change_direction(self, event):
        if event.keysym == "Left" and self.snake_dir != "Right":
            self.snake_dir = "Left"
        elif event.keysym == "Right" and self.snake_dir != "Left":
            self.snake_dir = "Right"
        elif event.keysym == "Up" and self.snake_dir != "Down":
            self.snake_dir = "Up"
        elif event.keysym == "Down" and self.snake_dir != "Up":
            self.snake_dir = "Down"

    def run_game(self):
        if self.running:
            head_x, head_y = self.snake[0]

            if self.snake_dir == "Left":
                head_x -= 10
            elif self.snake_dir == "Right":
                head_x += 10
            elif self.snake_dir == "Up":
                head_y -= 10
            elif self.snake_dir == "Down":
                head_y += 10

            new_head = (head_x, head_y)

            if new_head in self.snake or head_x < 0 or head_y < 0 or head_x >= 600 or head_y >= 400:
                self.running = False
                self.canvas.create_text(300, 200, text="Game Over!", fill="red", font=("Arial", 24))
            else:
                self.snake.insert(0, new_head)

                if new_head == self.food:
                    self.create_food()
                else:
                    self.snake.pop()

                self.update_snake()
                self.master.after(100, self.run_game)

    def create_food(self):
        self.canvas.delete("food")
        while True:
            food_x = random.randint(0, 59) * 10
            food_y = random.randint(0, 39) * 10
            if (food_x, food_y) not in self.snake:
                break
        self.food = (food_x, food_y)
        self.canvas.create_rectangle(food_x, food_y, food_x + 10, food_y + 10, fill="red", tags="food")

    def restart_game(self):
        self.running = True
        self.snake = [(100, 100), (90, 100), (80, 100)]
        self.snake_dir = "Right"
        self.canvas.delete("all")
        self.create_food()
        self.update_snake()
        self.run_game()

# თამაშის გაშვება
root = tk.Tk()
game = SnakeGame(root)
root.mainloop()