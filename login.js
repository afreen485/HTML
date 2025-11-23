<!DOCTYPE html>
<html lang="en">
    <head>
        <title>Login Page</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            .effect:hover a
            {
                font-size: 18px;
            }
            .ip:hover input
            {
                font-size: 15px;
            }
            .change:hover input
            {
                font-size: 14px;
            }
        </style>
    </head>
    <body style="height: 100vh; background: linear-gradient(to bottom, #54c7ed, #54e484); ; border: 20px; display: flex; justify-content:center; align-items:center;">
        <div style="border: 2px solid black; width:50%; height: 50%; border-radius: 10px; background-color: rgb(237, 230, 230); padding: 20px;">
                <form class="effect" action="#" method="post">
                <header align="center" style="font-size: 40px;"><b><u>Login Form</u></b></header>
                <br/><table align="center" style="font-size: 20px;">
                    <tr class="change">
                        <td><label for="User Name">User Name : </label></td>
                        <td><input type="text" placeholder="Enter User Name" name="name" id="User Name"></td>
                    </tr>
                    <tr class="change">
                        <td><br/><label for="email">Email ID : </label></td>
                        <td><br/><input type="text" id="email" placeholder="Enter Email ID" name="email"></td>
                    </tr>
                    <tr class="change">
                        <td><br/><label for="name">Password :</label></td>
                        <td><br/><input type="password" id="password" placeholder="Enter Password" name="password"></td>
                    </tr>
                    <br/>
                    <tr class="effect" style="font-size: 16px;">
                        <td align="right" colspan="2"><a style="color:purple" href="password.html">Forgot Password</a></td>
                    </tr>
                    <br/>
                    <tr class="effect" align="center" style="font-size: 16px">
                        <td colspan="2"><a href="RegForm.html">Start Registration</a></td>
                    </tr>
                    <br/>
                    <tr class="ip">
                        <td align="center" colspan="2"><br/><input type="submit" id="sub_btn" style="font-weight: lighter; color: black; background-color:rgb(101, 188, 101); width: 40%;" value="Login" name="submit"></td>
                    </tr>
                </table>
            </form><br/>
        </div>
        <script src="login.js" type="JavaScript"></script>
    </body>
</html>
