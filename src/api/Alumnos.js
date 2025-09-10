class Alumnos {
    constructor() {
        this.url = "https://jsonplaceholder.typicode.com/users";
    }

    consultar() {
        return new Promise((resolve, reject) => {
            fetch(this.url)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Error HTTP: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                  
                    const alumnos = data.slice(0, 5).map(user => ({
                        id: user.id,
                        nombre: user.name,
                        email: user.email,
                        edad: Math.floor(Math.random() * 15) + 20, 
                        curso: "Desarrollo React"
                    }));
                    resolve(alumnos);
                })
                .catch(error => {
                    reject(error);
                });
        });
    }
}

export default Alumnos;