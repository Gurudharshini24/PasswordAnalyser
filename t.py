import string
import math

password=input("Enter Password:")
upper=False
lower=False
number=False
special=False

for ch in password:
    if ch.isupper():
        upper=True
    elif ch.islower():
        lower=True
    elif ch.isdigit():
        number=True
    elif ch in string.punctuation:
        special=True
print("\nPassWord Analysis")
length = len(password)

print("Password Length:", length)

# Uniqueness Checking
if len(set(password)) == len(password):
    unique = True
else:
    unique = False

print("Unique Characters:", unique)


common_passwords = ["password", "12345678", "admin123", "qwerty123"]

if password.lower() in common_passwords:
    common = True
else:
    common = False

print("Common Password:", common)

pool=0
if upper:
    pool+=26
if lower:
    pool+=26
if number:
    pool+=10
if special:
    pool+=32
if pool>0:
    entrophy=len(password)*math.log2(pool)
else:
    entrophy=0

print("Entrophy",round(entrophy,2),"bits")

if length >= 8 and upper and lower and number and special and not common:

    print("\nPassword is VALID")

else:

    print("\nPassword is NOT VALID")

    print("\nSuggestions to Improve Password:")

    if length < 8:
        print("- Use at least 8 characters")

    if not upper:
        print("- Add an uppercase letter")

    if not lower:
        print("- Add a lowercase letter")

    if not number:
        print("- Add a number")

    if not special:
        print("- Add a special character")

    if not unique:
        print("- Avoid repeating characters")

    if common:
        print("- Avoid commonly used passwords")
        
if entrophy<40:
    print("Strength:Weak")  
elif entrophy<60:
    print("Strength:Moderate")        
else:
    print("Strength:Strong")        





   