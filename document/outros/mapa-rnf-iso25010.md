# Mapa dos requisitos não funcionais pela ISO/IEC 25010 (Seção 3.3.3)

A Seção 3.3.3 organiza os requisitos não funcionais (RNF) pelas oito características de qualidade de produto da ISO/IEC 25010:2011, a norma internacional que define o que observar na qualidade de um sistema (INTERNATIONAL ORGANIZATION FOR STANDARDIZATION, 2011). As oito características são adequação funcional, eficiência de desempenho, compatibilidade, usabilidade, confiabilidade, segurança, manutenibilidade e portabilidade. Cada uma recebe um RNF, ligado a uma demanda concreta do Termo de Abertura do Projeto (TAPI), de uma regra de negócio da Seção 3.3.2 ou de uma persona da Seção 3.2.1.

## 1. Troca dos eixos do template pelas características da norma

O template da Seção 3.3.3 trazia oito eixos (usabilidade, confiabilidade, desempenho, suportabilidade, segurança, capacidade, restrições de design e organizacionais). Esses eixos misturam o modelo FURPS+, usado em engenharia de requisitos, com a ISO/IEC 25010, e três deles não existem na norma. O grupo passou a usar as oito características da norma, como pede o artefato. Os eixos antigos foram distribuídos assim.

| Eixo do template | Característica da ISO/IEC 25010 que passa a tratar o tema |
|---|---|
| Usabilidade | Usabilidade |
| Confiabilidade | Confiabilidade |
| Desempenho | Eficiência de desempenho |
| Suportabilidade | Manutenibilidade |
| Segurança | Segurança |
| Capacidade | Eficiência de desempenho (subcaracterística capacidade) |
| Restrições de design | Portabilidade (instalação em ambiente externo) e compatibilidade (protocolo de troca de dados) |
| Organizacionais | Não é característica de produto. As restrições do TAPI que valem para todo o projeto continuam nas regras de negócio da Seção 3.3.2 |

A edição de 2011 da norma foi revisada em 2023, e a nova edição tem nove características. O grupo manteve a edição de 2011 porque o artefato pede as oito características dessa versão.

## 2. Demanda de negócio de cada característica

| Característica | Subcaracterística em foco | Demanda de negócio do projeto | Origem | RNF |
|---|---|---|---|---|
| Adequação funcional | Correção funcional, que é entregar o resultado certo | O nível de conforto mostrado no refúgio precisa corresponder às faixas combinadas, porque é a única informação que a pessoa usa para decidir se fica ou segue | TAPI, objetivo de "monitorar e comunicar as condições de conforto térmico"; RN01 e RN02; persona Dona Cida | RNF01 |
| Eficiência de desempenho | Comportamento no tempo, que é o tempo de resposta | A leitura precisa chegar ao painel enquanto ainda representa a condição do refúgio, e o display precisa acompanhar a mudança do ambiente | TAPI, problema de monitorar "em tempo real" as condições dos pontos; RN05; persona Alice Nunes | RNF03 |
| Compatibilidade | Interoperabilidade, que é a troca de dados com outros sistemas | Os dados enviados pelo dispositivo precisam ser lidos pela plataforma e, no futuro, por bases ou sistemas municipais sem conversão manual | TAPI, insumos digitais, "possibilidade de integração com bases de dados ou sistemas municipais existentes"; RN08 e RN16 | RNF06 |
| Usabilidade | Inteligibilidade e operabilidade, que é entender e usar sem ajuda | A pessoa no refúgio precisa entender o nível de conforto sem tocar no aparelho e sem interpretar números de temperatura e umidade | TAPI, escopo macro, "informações simples sobre as condições do ambiente"; RN03; persona Dona Cida, de 68 anos | RNF02 |
| Confiabilidade | Disponibilidade, tolerância a falhas e recuperabilidade | O dispositivo precisa funcionar o ano todo e continuar informando no local mesmo sem WiFi, e voltar ao normal sozinho depois de uma falha | TAPI, sazonalidade, "o dispositivo deve operar continuamente"; RN19 e RN20; persona Willy Moussa | RNF04 |
| Segurança | Confidencialidade e autenticidade | Só dispositivos cadastrados podem enviar leituras, só a gestão do SEMASA acessa o painel, e nenhum dado pessoal de munícipe pode ser coletado | TAPI, restrições e conteúdo restrito; RN12, RN18 e RN21; Política de Privacidade da Seção 3.1.6 | RNF05 |
| Manutenibilidade | Modificabilidade e modularidade | Trocar o sensor DHT22 pelo BME280 ou mudar um parâmetro não pode exigir reescrever o firmware inteiro | TAPI, "flexibilidade quanto ao formato físico e à configuração final"; RN01, que prevê a troca de sensor; BME280 na Tabela 5 da BOM | RNF07 |
| Portabilidade | Adaptabilidade e instalabilidade | O dispositivo será instalado ao ar livre, sujeito a sol e chuva, e precisa ser replicado em outros refúgios sem mudar o firmware | TAPI, especificações de infraestrutura e entregável de "possibilidades de evolução e replicação"; gabinete da BOM (SEM-300) | RNF08 |

## 3. Fontes

- INTERNATIONAL ORGANIZATION FOR STANDARDIZATION. ISO/IEC 25010:2011: systems and software engineering, systems and software Quality Requirements and Evaluation (SQuaRE), system and software quality models. Genebra: ISO, 2011. Disponível em: https://www.iso.org/standard/35733.html. Acesso em: 29 out. 2026.
- SEMASA. Dispositivo IoT para refúgios climáticos: Termo de Abertura do Projeto Inteli (TAPI), 1AMD4, Solução para IoT. Santo André: SEMASA, 2026a.
- Seções 3.1.6, 3.1.7, 3.2.1 e 3.3.2 da documentação.
