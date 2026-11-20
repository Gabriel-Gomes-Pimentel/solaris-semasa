# Método de interpretação da carga do circuito RC

A carga observada do capacitor será comparada com a previsão teórica a partir dos tempos efetivos, das tensões medidas, do gráfico com os pontos experimentais e a curva teórica e dos valores dos componentes realmente montados.

## Referência teórica e registros necessários

No circuito do enunciado, os resistores R1 e R2 ficam em paralelo e o conjunto fica em série com o capacitor. A constante de tempo teórica é o produto da resistência equivalente pela capacitância (LING; SANNY; MOEBS, 2016). O projeto do grupo 3 prevê R1 de 82 kΩ, R2 de 39 kΩ e capacitor de 2200 µF, o que fornece aproximadamente 58,1 s. Esse número é uma referência de projeto, não uma medição. Antes da comparação final, os componentes montados devem ser conferidos com o cálculo teórico do relatório. Se algum valor for diferente do previsto, a diferença deve ser registrada e a constante de tempo teórica para o circuito realmente montado deve ser recalculada antes da análise, sem apresentar o valor de projeto como se descrevesse outra montagem.

Cada leitura experimental deve manter o tempo efetivo, em segundos, e a tensão no capacitor, em volts. Também precisam ser registrados a tensão da fonte, a tensão inicial do capacitor, a resolução e o intervalo de atualização do instrumento, além de eventuais interrupções. O instante zero é o momento em que a alimentação é aplicada ao circuito após a descarga. Se a tensão inicial não estiver próxima de zero na escala do instrumento, deve-se verificar a descarga e repetir a medição antes de tratar a série como uma carga iniciada com o capacitor descarregado.

## Estimativa da constante de tempo experimental

Durante a carga, uma constante de tempo corresponde ao instante em que a tensão do capacitor alcança aproximadamente 63,2% da diferença entre sua tensão inicial e a tensão final para a qual tende (LING; SANNY; MOEBS, 2016). A tensão medida da fonte será a referência principal para o valor final. A tensão do capacitor aos 300 s também deverá ser registrada, pois esse instante corresponde a cerca de cinco constantes de tempo do projeto. Se a diferença entre essas duas referências superar a resolução do instrumento, a tensão-alvo e a constante de tempo experimental serão calculadas com cada uma delas, e os dois resultados serão apresentados. A tensão-alvo é calculada antes de observar o cruzamento na tabela.

```math
V_{\text{alvo}} = V_{\text{inicial}} + 0{,}632 \left(V_f - V_{\text{inicial}}\right)
```

Nessa expressão, Vf representa a referência de tensão final adotada em cada cálculo.

Devem ser localizadas duas leituras consecutivas da mesma carga, uma abaixo e outra acima da tensão-alvo. Se nenhuma leitura coincidir exatamente com o alvo, o instante do cruzamento pode ser estimado por interpolação linear entre os tempos reais dessas duas leituras.

```math
t_{\text{alvo}} = t_a + \frac{\left(V_{\text{alvo}} - V_a\right)\left(t_b - t_a\right)}{V_b - V_a}
```

Nessa expressão, os índices a e b identificam as leituras imediatamente anterior e posterior ao cruzamento. A constante de tempo experimental é o tempo transcorrido entre a aplicação da alimentação e o tempo-alvo. Quando a tabela já usa tempos transcorridos a partir de zero, aplica-se a relação a seguir.

```math
\tau_{\text{experimental}} = t_{\text{alvo}}
```

A estimativa deve ser informada em segundos e com precisão compatível com o intervalo de amostragem e com a resolução do instrumento. Se as leituras não cruzarem a tensão-alvo, se os tempos não forem confiáveis ou se houver uma interrupção relevante, o método não permite determinar a constante de tempo experimental nessa série. Nesse caso, o problema deve ser descrito e a coleta repetida, em vez de preencher um valor por suposição.

Como verificação complementar, os pontos válidos podem ser ajustados por uma reta após a transformação abaixo. Devem ser usados somente os pontos em que o argumento do logaritmo seja maior que zero e menor ou igual a um.

```math
y = \ln\left(1 - \frac{V_C - V_{\text{inicial}}}{V_f - V_{\text{inicial}}}\right)
```

No gráfico de y em função do tempo, o coeficiente angular da reta corresponde a menos o inverso da constante de tempo. O resultado do ajuste deve informar a qualidade da aproximação e usar as mesmas referências de tensão final adotadas no método principal. Esse cálculo complementa a estimativa pelo cruzamento de 63,2%, que permanece como resultado principal.

## Comparação com a curva teórica

O gráfico deve apresentar os pontos experimentais nos seus tempos efetivos e, nos mesmos eixos, a curva teórica de tensão em função do tempo. O eixo horizontal indica tempo em segundos; o vertical, tensão no capacitor em volts. A curva teórica usa a constante de tempo calculada para os componentes escolhidos e a tensão de alimentação definida para a comparação. A observação deve considerar tanto o crescimento inicial quanto a aproximação da tensão final, sem concluir compatibilidade apenas porque alguns pontos parecem próximos da linha.

Depois da coleta, a diferença em segundos será a constante de tempo experimental menos a constante de tempo teórica. Seu sinal mostra se a carga medida foi mais lenta ou mais rápida do que a previsão. Para expressar o tamanho da diferença em relação à referência teórica, será usada a diferença percentual absoluta.

```math
\text{Diferença percentual} = 100 \times \frac{\left|\tau_{\text{experimental}} - \tau_{\text{teórica}}\right|}{\tau_{\text{teórica}}}
```

O resultado numérico dessa comparação só pode ser preenchido após a obtenção da tabela experimental e do gráfico. A margem de 10 s prevista no enunciado vale para o projeto da constante de tempo, não é um limite de aceitação da curva medida. O enunciado não estabelece uma tolerância percentual para declarar as duas curvas compatíveis; por isso, a interpretação deverá considerar a dispersão dos pontos, a resolução do instrumento e as condições reais do ensaio, sem criar um limite de aprovação depois de conhecer o resultado.

## Possíveis fontes de discrepância

Uma diferença entre a curva medida e a teórica pode estar relacionada à tolerância dos resistores e do capacitor, à tensão real da fonte, ao atraso entre energizar e iniciar o cronômetro, ao intervalo de atualização do instrumento, à descarga incompleta ou ao contato dos fios na protoboard. Essas são hipóteses a verificar com os registros da bancada, não causas já demonstradas. A conclusão deverá separar o que foi observado, o que foi calculado e o que permanece apenas como explicação possível.

## Referência

LING, Samuel J.; SANNY, Jeff; MOEBS, William. *University physics*: volume 2. Houston: OpenStax, 2016. Seção 10.5, RC circuits. Disponível em: https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits. Acesso em: 10 nov. 2026.

INSTITUTO DE TECNOLOGIA E LIDERANÇA. *Artefato de Física*: análise experimental de circuito RC. Módulo 2025.2B.IN04. Professores Fernando Pizzo, Geraldo Magela e Henrique Paiva. São Paulo: Inteli, nov. 2025. Enunciado de atividade, não publicado.
