class Api {
    baseUrl = 'http://localhost:2000'

    async register(body) {
        const res = await fetch(`${this.baseUrl}/user`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        })

        return res
    }

    async login(body) {
        const res = await fetch(`${this.baseUrl}/user/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        })

        return res
    }
}

export const api = new Api()