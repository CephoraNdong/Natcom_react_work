function Login() {
    return (
        <>
            <div className="login">

                <h1>Log Here</h1>
                <form action="">
                    <div className="form-group">
                        <label htmlFor="">Username</label>
                        <input type="text" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="">Password</label>
                        <input type="password" />
                    </div>

                    <button>Log In</button>
                </form>

            </div>
        </>
    )
}

/*On va utiliser "export" pour envoyer la form
 dans un espece de cloud et on va appeler 
 la fonction dans "App.jsx" afin d'y avoir acces*/

/* XML est case sensitive, il est preferable de creer 
les dossiers avec une lettre majuscule*/

export default Login 