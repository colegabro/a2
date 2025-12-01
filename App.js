import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, Button, StyleSheet, Keyboard } from 'react-native';
import React, { useState } from 'react';

export default function CalculadoraSoma() {
  // 1. Definição dos Estados
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState(null);

  // 2. Função de Soma
  const handleSoma = () => {
    // Substitui vírgula por ponto para garantir compatibilidade numérica
    const n1 = parseFloat(numero1.replace(',', '.'));
    const n2 = parseFloat(numero2.replace(',', '.'));

    // Validação: Checa se os valores são números válidos
    if (isNaN(n1) || isNaN(n2)) {
      alert('Por favor, insira números válidos.');
      setResultado('Erro');
      return;
    }

    // Atualiza o estado do resultado
    setResultado(n1 + n2);
    Keyboard.dismiss(); // Fecha o teclado após calcular
  };

  // 3. Função de Limpar (Extra)
  const handleLimpar = () => {
    setNumero1('');
    setNumero2('');
    setResultado(null);
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de Soma</Text>

      {/* Input 1 */}
      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />

      {/* Input 2 */}
      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      {/* Botões */}
      <View style={styles.botaoContainer}>
        <View style={styles.botaoWrapper}>
          <Button title="Somar" onPress={handleSoma} />
        </View>
        <View style={styles.botaoWrapper}>
          <Button title="Limpar" onPress={handleLimpar} color="red" />
        </View>
      </View>

      {/* Exibição do Resultado */}
      <View style={styles.resultadoContainer}>
        <Text style={styles.resultadoLabel}>Resultado:</Text>
        <Text style={styles.resultadoValor}>
          {resultado !== null ? resultado : '---'}
        </Text>
      </View>
    </View>
  );
}

// 4. Estilização (Extra)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  botaoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  botaoWrapper: {
    width: '48%', // Para os botões ficarem lado a lado
  },
  resultadoContainer: {
    alignItems: 'center',
    marginTop: 20,
    padding: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
  },
  resultadoLabel: {
    fontSize: 18,
    color: '#555',
  },
  resultadoValor: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007BFF',
    marginTop: 5,
  },
});


