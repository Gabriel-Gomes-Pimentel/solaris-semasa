# Método de interpretação da carga do circuito RC

Este método define como comparar a carga observada do capacitor com a previsão teórica depois da coleta. A análise usará a tabela de tempos efetivos e tensões medidas, o gráfico que reúne os pontos experimentais e a curva teórica, e os valores dos componentes realmente montados. Nenhum valor experimental é apresentado nesta preparação.

## Referência teórica e registros necessários

No circuito do enunciado, os resistores R1 e R2 ficam em paralelo e o conjunto fica em série com o capacitor. A constante de tempo teórica é o produto da resistência equivalente pela capacitância. O projeto do grupo 3 prevê R1 de 82 kΩ, R2 de 39 kΩ e capacitor de 2200 µF, o que fornece aproximadamente 58,1 s. Esse número é uma referência de projeto, não uma medição. Antes da comparação final, os componentes montados devem ser conferidos com o cálculo teórico do relatório. Se algum valor for diferente do previsto, a diferença deve ser registrada e a constante de tempo teórica para o circuito realmente montado deve ser recalculada antes da análise, sem apresentar o valor de projeto como se descrevesse outra montagem.

Cada leitura experimental deve manter o tempo efetivo, em segundos, e a tensão no capacitor, em volts. Também precisam ser registrados a tensão da fonte, a tensão inicial do capacitor, a resolução e o intervalo de atualização do instrumento, além de eventuais interrupções. O instante zero é o momento em que a alimentação é aplicada ao circuito após a descarga. Se a tensão inicial não estiver próxima de zero na escala do instrumento, deve-se verificar a descarga e repetir a medição antes de tratar a série como uma carga iniciada com o capacitor descarregado.

## Estimativa da constante de tempo experimental

Durante a carga, uma constante de tempo corresponde ao instante em que a tensão do capacitor alcança aproximadamente 63,2% da diferença entre sua tensão inicial e a tensão final para a qual tende. Com a fonte estável, usa-se a tensão medida da fonte como referência para esse valor final. A tensão-alvo é calculada antes de observar o cruzamento na tabela:

V_alvo = V_inicial + 0,632 × (V_fonte − V_inicial).

Devem ser localizadas duas leituras consecutivas da mesma carga, uma abaixo e outra acima da tensão-alvo. Se nenhuma leitura coincidir exatamente com o alvo, o instante do cruzamento pode ser estimado por interpolação linear entre os tempos reais dessas duas leituras:

t_alvo = t_a + (V_alvo − V_a) × (t_b − t_a) / (V_b − V_a).

Nessa expressão, os índices a e b identificam as leituras imediatamente anterior e posterior ao cruzamento. A constante de tempo experimental é o tempo transcorrido entre a aplicação da alimentação e t_alvo. Quando a tabela já usa tempos transcorridos a partir de zero, τ_experimental = t_alvo. A estimativa deve ser informada em segundos e com precisão compatível com o intervalo de amostragem e com a resolução do instrumento. Se as leituras não cruzarem a tensão-alvo, se os tempos não forem confiáveis ou se houver uma interrupção relevante, o método não permite determinar τ_experimental nessa série; o problema deve ser descrito e a coleta repetida, em vez de preencher um valor por suposição.

## Comparação com a curva teórica

O gráfico deve apresentar os pontos experimentais nos seus tempos efetivos e, nos mesmos eixos, a curva teórica de tensão em função do tempo. O eixo horizontal indica tempo em segundos; o vertical, tensão no capacitor em volts. A curva teórica usa a constante de tempo calculada para os componentes escolhidos e a tensão de alimentação definida para a comparação. A observação deve considerar tanto o crescimento inicial quanto a aproximação da tensão final, sem concluir compatibilidade apenas porque alguns pontos parecem próximos da linha.

Depois da coleta, a diferença em segundos será τ_experimental − τ_teórica. Seu sinal mostra se a carga medida foi mais lenta ou mais rápida do que a previsão. Para expressar o tamanho da diferença em relação à referência teórica, será usada a diferença percentual absoluta:

Diferença percentual = 100 × |τ_experimental − τ_teórica| / τ_teórica.

O resultado numérico dessa comparação só pode ser preenchido após a obtenção da tabela experimental e do gráfico. A margem de 10 s prevista no enunciado vale para o projeto da constante de tempo, não é um limite de aceitação da curva medida. O enunciado não estabelece uma tolerância percentual para declarar as duas curvas compatíveis; por isso, a interpretação deverá considerar a dispersão dos pontos, a resolução do instrumento e as condições reais do ensaio, sem criar um limite de aprovação depois de conhecer o resultado.

## Possíveis fontes de discrepância

Uma diferença entre a curva medida e a teórica pode estar relacionada à tolerância dos resistores e do capacitor, à tensão real da fonte, ao atraso entre energizar e iniciar o cronômetro, ao intervalo de atualização do instrumento, à descarga incompleta ou ao contato dos fios na protoboard. Essas são hipóteses a verificar com os registros da bancada, não causas já demonstradas. A conclusão deverá separar o que foi observado, o que foi calculado e o que permanece apenas como explicação possível.

## Referência

INSTITUTO DE TECNOLOGIA E LIDERANÇA. *Artefato de Física*: análise experimental de circuito RC. Módulo 2025.2B.IN04. Professores Fernando Pizzo, Geraldo Magela e Henrique Paiva. São Paulo: Inteli, nov. 2025. Enunciado de atividade, não publicado.
