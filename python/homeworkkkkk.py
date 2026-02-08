import random

# ბრძოლის ფუნქცია
def fight(health, gold):
    print("\nბრძოლა იწყება!")
    outcome = random.choice(["win", "lose"])
    if outcome == "win":
        gold_earned = random.randint(10, 20)
        gold += gold_earned
        print(f"თქვენ მოიგეთ ბრძოლა და მიიღეთ {gold_earned} ოქრო!")
    else:
        damage = random.randint(10, 20)
        health -= damage
        print(f"თქვენ წააგეთ ბრძოლა და დაკარგეთ {damage} ჯანმრთელობა.")
    return health, gold

# დასვენების ფუნქცია
def rest(health):
    print("\nდასვენება...")
    health_restored = random.randint(5, 15)
    health += health_restored
    if health > 100:
        health = 100
    print(f"თქვენ აღიდგინეთ {health_restored} ჯანმრთელობა. ამჟამინდელი ჯანმრთელობა: {health}")
    return health

# განძის ძებნის ფუნქცია
def search_treasure():
    print("\nგანძის ძებნა...")
    gold_found = random.randint(5, 25)
    print(f"თქვენ იპოვეთ {gold_found} ოქრო!")
    return gold_found

# მთავარი თამაში
def play_game():
    print("მოგესალმებით სათავგადასავლო თამაშში!")
    name = input("შეიყვანეთ თქვენი სახელი: ")
    print(f"\nმოგესალმებით, {name}!")

    health = 100
    gold = 0

    while health > 0:
        print("\nრას გააკეთებთ?")
        print("1. იბრძოლე")
        print("2. დაისვენე")
        print("3. ეძებე განძი")
        print("4. დატოვე თამაში")
        choice = input("აირჩიეთ მოქმედება (1/2/3/4): ")

        if choice == "1":
            health, gold = fight(health, gold)
        elif choice == "2":
            health = rest(health)
        elif choice == "3":
            gold += search_treasure()
        elif choice == "4":
            print("თამაშიდან გამოსვლა. ნახვამდის!")
            break
        else:
            print("არასწორი არჩევანი. სცადეთ თავიდან.")

        print(f"\n{health} ჯანმრთელობა | {gold} ოქრო")

        if health <= 0:
            print("\nთქვენ დამარცხდით! თამაში დასრულდა.")
        elif gold >= 100:
            print("\nგილოცავთ! თქვენ მოიგეთ თამაში და შეაგროვეთ 100 ოქრო!")
            break

play_game()

