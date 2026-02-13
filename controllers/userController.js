import { users } from '../data/data.js';

export const getAllUsers = (req, res) => {
    res.status(200).json({
        data: users,
        count: users.length
    });
};

export const createUser = (req, res) => {
    const { name, email, password, passwordConfirm, age } = req.body;
    
    // Validação de campos obrigatórios
    if (!name || !email || !password || !passwordConfirm || !age) {
        return res.status(400).json({ 
            message: "Todos os campos são obrigatórios (nome, email, senha, confirmação de senha e idade)" 
        });
    }

    // Validação de password vs passwordConfirm
    if (password !== passwordConfirm) {
        return res.status(400).json({ 
            message: "As senhas não correspondem" 
        });
    }

    // Validação de comprimento da senha
    if (password.length < 6) {
        return res.status(400).json({ 
            message: "A senha deve ter no mínimo 6 caracteres" 
        });
    }

    // Validação de e-mail duplicado
    const emailExists = users.some(user => user.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
        return res.status(409).json({ 
            message: "Este e-mail já está cadastrado no sistema" 
        });
    }

    // Criação do novo usuário
    const newUser = {
        id: users.length + 1,
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: password,
        age: parseInt(age),
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
    }; 

    users.push(newUser);
    res.status(201).json({ 
        message: "Usuário cadastrado com sucesso!",
        data: newUser 
    });
};