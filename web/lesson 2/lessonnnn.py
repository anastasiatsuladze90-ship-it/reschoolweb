# ამოცანა 1 :

# დაწერე ფუნქცია, რომელიც მიიღებს რიცხვების სიას და დააბრუნებს მათი ჯამს.

def sum_list(numbers):
    return sum(numbers)


# ამოცანა 2 : 

# დაწერე ფუნქცია, რომელიც მიიღებს სტრიქონების სიას და დააბრუნებს ყველაზე გრძელ სტრიქონს.

def longest_string(strings):
    return max(strings, key=len)


# ამოცანა 3 : 

# დაწერე ფუნქცია, რომელიც სიის ყველა ელემენტს გააორმაგებს და დააბრუნებს ახალ სიას.


def double_elements(lst):
    return [x * 2 for x in lst]




# ამოცანა 4 : 

# დაწერე ფუნქცია, რომელიც სიაში დატოვებს მხოლოდ ლუწ რიცხვებს.

def even_numbers(lst):
    return [x for x in lst if x % 2 == 0]


print(even_numbers([1,21,4,34,534,635,64,36]))



# ამოცანა 5 : 

# დაწერე ფუნქცია, რომელიც ამოწმებს, შეიცავს თუ არა სია კონკრეტულ ელემენტს.

def contains_element(list, element):
    if element in list:
        return True
    else:
        return False


numbers = [5, 8, 12, 3, 7]

print(contains_element(numbers, 8))   
print(contains_element(numbers, 10))





