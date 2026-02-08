import tkinter as tk
import random


WIDTH = 600
HEIGHT = 400
BALL_RADIUS = 10
PADDLE_WIDTH = 100
PADDLE_HEIGHT = 10
BLOCK_WIDTH = 60
BLOCK_HEIGHT = 20
BLOCK_ROWS = 5
BLOCK_COLUMNS = 10


BACKGROUND_COLOR = "black"
BALL_COLOR = "red"
PADDLE_COLOR = "green"
BLOCK_COLOR = "blue"

class BlockBlastGame:
    def __init__(self, root):
        self.root = root
        self.root.title("Block Blast Game")
        self.canvas = tk.Canvas(self.root, width=WIDTH, height=HEIGHT, bg=BACKGROUND_COLOR)
        self.canvas.pack()

        self.paddle = self.canvas.create_rectangle(WIDTH // 2 - PADDLE_WIDTH // 2, HEIGHT - 30, WIDTH // 2 + PADDLE_WIDTH // 2, HEIGHT - 20, fill=PADDLE_COLOR)
        self.ball = self.canvas.create_oval(WIDTH // 2 - BALL_RADIUS, HEIGHT - 50 - BALL_RADIUS, WIDTH // 2 + BALL_RADIUS, HEIGHT - 50 + BALL_RADIUS, fill=BALL_COLOR)

        self.blocks = []
        self.create_blocks()

        self.ball_speed_x = 3
        self.ball_speed_y = -3
        self.paddle_speed = 15

        self.score = 0
        self.game_over = False

        self.root.bind("<Left>", self.move_paddle_left)
        self.root.bind("<Right>", self.move_paddle_right)

        self.update_game()

    def create_blocks(self):
        """Block-ების შექმნა"""
        for row in range(BLOCK_ROWS):
            for col in range(BLOCK_COLUMNS):
                x1 = col * (BLOCK_WIDTH + 5) + 50
                y1 = row * (BLOCK_HEIGHT + 5) + 50
                x2 = x1 + BLOCK_WIDTH
                y2 = y1 + BLOCK_HEIGHT
                block = self.canvas.create_rectangle(x1, y1, x2, y2, fill=BLOCK_COLOR)
                self.blocks.append(block)

    def move_paddle_left(self, event):
        """პადლის მარცხნივ გადაადგილება"""
        if not self.game_over:
            self.canvas.move(self.paddle, -self.paddle_speed, 0)

    def move_paddle_right(self, event):
        """პადლის მარჯვნივ გადაადგილება"""
        if not self.game_over:
            self.canvas.move(self.paddle, self.paddle_speed, 0)

    def update_game(self):
        """თამაშის განახლება"""
        if self.game_over:
            self.canvas.create_text(WIDTH // 2, HEIGHT // 2, text=f"Game Over! Score: {self.score}", fill="white", font=('Arial', 20))
            return

        
        self.canvas.move(self.ball, self.ball_speed_x, self.ball_speed_y)
        ball_coords = self.canvas.coords(self.ball)
        
        
        if ball_coords[0] <= 0 or ball_coords[2] >= WIDTH:
            self.ball_speed_x = -self.ball_speed_x
        if ball_coords[1] <= 0:
            self.ball_speed_y = -self.ball_speed_y
        if ball_coords[3] >= HEIGHT:
            self.game_over = True

        
        paddle_coords = self.canvas.coords(self.paddle)
        if (ball_coords[2] >= paddle_coords[0] and ball_coords[0] <= paddle_coords[2] and 
            ball_coords[3] >= paddle_coords[1] and ball_coords[3] <= paddle_coords[3]):
            self.ball_speed_y = -self.ball_speed_y

        
        for block in self.blocks[:]:
            block_coords = self.canvas.coords(block)
            if (ball_coords[2] >= block_coords[0] and ball_coords[0] <= block_coords[2] and 
                ball_coords[1] <= block_coords[3] and ball_coords[3] >= block_coords[1]):
                self.canvas.delete(block)
                self.blocks.remove(block)
                self.ball_speed_y = -self.ball_speed_y
                self.score += 1

        
        self.root.title(f"Block Blast Game - Score: {self.score}")

        
        self.root.after(10, self.update_game)


root = tk.Tk()
game = BlockBlastGame(root)
root.mainloop()


