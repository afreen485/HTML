import mysql.connector
conn = mysql.connector.connect(
    host='localhost',
    password='Ayesha1111',
    user='root'
)
if conn.is_connected():
    print("Connection established")
