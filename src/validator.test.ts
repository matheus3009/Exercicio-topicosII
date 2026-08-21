// src/validator.test.ts
// O compilador de TypeScript resolverá o módulo JavaScript de forma transparente
import validarChamado from './validator';

describe('Suíte de Testes - Validador de Chamados (Service Desk)', () => {
    
    test('Deve validar com sucesso um chamado com título preenchido', () => {
        const resultado = validarChamado("Titulo de chamado preenchido");
        expect(resultado).toBe(true);
    });

    test('Deve lançar erro se o título do chamado for vazio', () => {
        expect(() => {
            validarChamado("");
        }).toThrow("O título do chamado não pode ser vazio.");
    });

    test('Deve lançar erro se o título for composto apenas por espaços em branco', () => {
        expect(() => {
            validarChamado("   ");
        }).toThrow("O título do chamado não pode ser vazio.");
    });

    test('Deve lançar erro se o título do chamado tiver menos de 5 caracteres', () => {
        expect(() => {
            validarChamado("test");
        }).toThrow("O título do chamado deve ter pelo menos 5 caracteres.");
    });

    test('Deve lançar erro se o título do chamado tiver mais de 100 caracteres', () => {
        expect(() => {
            validarChamado("A".repeat(101));
        }).toThrow("O título do chamado não pode ter mais de 100 caracteres.");
    });

    test('Deve aceitar um título com exatamente 5 caracteres', () => {
        const resultado = validarChamado("testando");
        expect(resultado).toBe(true);
    });

    test('Deve aceitar um título com exatamente 100 caracteres', () => {
        const resultado = validarChamado("A".repeat(100));
        expect(resultado).toBe(true);
    });
});

