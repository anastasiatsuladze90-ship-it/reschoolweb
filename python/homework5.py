game_list = ['pubg', 'gta', 'happy day']
#game_list.append('truck simulator')
game_list.insert(0, 'truck simulator')
print(game_list)
print(len(game_list))

if 'pubg' in game_list:
    print('yes')
else:
    print('no')

food_list = ['cezari', 'burgeri', 'pica']
#food_list.append('fri')
food_list.insert(0, 'fri')
print(food_list)
print(len(food_list))

if 'shaurma' in food_list:
    print('yes')
else:
    print('no')



film_list = ['harry poter', 'grown ups', 'my girl']
print(film_list)
film_list[1] =  'red one'
film_list.remove('my girl')
print(film_list)