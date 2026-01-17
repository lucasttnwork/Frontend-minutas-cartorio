**ESTRUTURAÇÃO DA PLATARORMA**

**1\) DADOS DOS ENVOLVIDOS:** 

**1.1) Documentos dos Outorgantes, e** 

**1.2) Documentos dos Outorgados.** 

**2\) IMÓVEL E NEGÓCIO JURÍDICO:** 

**2.1) Imóvel \- tela com os dados dos:** 

2.1.1)  imóvel, 

2.1.2) proprietários (para saber quem são os proprietários,  a IA tem de ler a matrícula, extrair os dados e aplicar as regras jurídicas que estão abaixo) e 

2.1.3) ônus. 

**2.2) Negócio Jurídico, aqui a tela onde consta:** 

2.2.1) valor de negociação (que será extraído do contrato de compromisso de compra e venda ou digitado pelo escrevente), 

2.2.2) o tipo de negociação (venda e compra, doação, permuta, dação em pagamento, o que também será extraído do contrato de compromisso ou digitado pelo escrevente), 

2.2.3) a forma de pagamento (que será extraído do contrato de compromisso de compra e venda ou digitado pelo escrevente) e 

2.2.4) a qualificação das partes como adquirentes ou alienantes, cônjuge autorizante ou simplesmente cônjuge não participante  (isso a IA tem de fazer, sendo que a IA tem de pegar os dados dos proprietários, processar juridicamente conforme as regras que deixei no documento e devolver se a pessoa cujos documentos enviamos é alienante, adquirente, ou apenas autoriza o cônjuge (cônjuge autorizante) ou ainda não é parte mas seus dados tem de constar na condição casado com um adquirente ou alienante (cônjuge não participante).

**Grifado de verde o que está OK**

**Grifado de amarelo o que precisa de ajustes ou há sugestões**

**ESCOPO: Criar um MVP para escrituras de compra e venda**

Em preto as sugestões de como ficará a plataforma

Em vermelho as anotações para orientar o programador

\---------------------------------- // \----------------------------------

Página 1

CRIAÇÃO DE ORDEM DE SERVIÇO

NÚMERO DO PROTOCOLO INTERNO:

\-------------------------------------------------

Página 2

CRIAÇÃO DE ORDEM DE SERVIÇO

**DOCUMENTOS DOS OUTORGANTES**  (Mudar a ordem, começando pelos vendedores (outorgantes), pois esta é a ordem natural da escritura a que o escrevente já está acostumado)

Criar um botão denominado “INSTRUÇÕES”. 

Ao clicar, aparecem as instruções abaixo e ao clicar novamente, elas são recolhidas. Isso para que as instruções não ocupem muito espaço na tela. 

Faça o upload dos documentos de todos os outorgantes e seus representantes:

A) De preferência da imagem da Carteira Nacional de Habilitação \- CNH aberta e de forma que todos os dados estejam visíveis. Caso não possua CNH, outro documento com foto pode ser utilizado, como o RG. 

B) Apresente certidão de nascimento ou de casamento e/ou escritura de união estável, registro dessa no RCPN e no Registro de Imóveis, quando houver. 

C) Apresente comprovante de endereço

D) A presente CNDT

E) Apresente CND do INSS

F) Para pessoas jurídicas apresente contrato social atualizado, ficha cadastral atualizada, inscrição no CNPJ, QSA, Ata de Eleição de Administradores e Certidão de Registro, se houver, e procuração, se houver)

(constar o título “**DOCUMENTOS DOS OUTORGANTES**” em negrito e caixa alta e as orientações em fonte bem pequena, de forma que não ocupe espaço e o usuário não precise rolar a tela para baixo para ver toda a tela)

(Será preciso ler certidões de casamento para verificar data do casamento, data de separação e data de divórcio. Estas informações não constam em campos padrões, é preciso ler a certidão e compreender, sugerindo uso de IA)

(também será preciso ler a escritura e o registro da união estável para ler data de escritura, regime de bens e data de registro no Livro e do Registro Civil das Pessoas Naturais e data de registro no Livro 3 do Ofício de Registro de Imóveis)

(também será preciso ler contratos sociais e estatutos de pessoas jurídicas, atas de nomeação de diretores de pessoas jurídicas e procurações, sugerindo uso de IA)

|  |
| :---- |

\-------------------------------------------------

Página 3

CRIAÇÃO DE ORDEM DE SERVIÇO

**OUTORGANTES \- CONFERÊNCIA E COMPLEMENTAÇÃO**

Confira todos os dados e preencha os campos faltantes. 

PESSOA NATURAL

(seguir a seguinte ordem, que é a ordem natural da escritura)

Nome         

Nacionalidade 

Profissão   

Data de Nascimento (se estiver com dificuldade neste campo, pode deixar, pois ele não é essencial agora no MVP)

CPF     

RG   

Órgão Emissor do RG – Algumas vezes está constando SSP/MG, outras apenas SSP. O certo é apenas SSP, não trazendo o Estado neste campo. 

(Atualmente o sistema está indicando o Departamento Nacional de Trânsito, mas está errado. Este campo somente será preenchido quando for apresentada carteira de identidade, onde se extrairá que o órgão emissor do RG é, por exemplo,  a Secretaria de Segurança Pública de um Estado, exemplo: SSP)

Estado Emissor do RG:

Data de Emissão do RG: (constar este campo específico para o RG, diferenciando da data de Emissão da CNH)

CNH: em alguns testes não apareceu o número da CNH

Órgão Emissor da CNH – em alguns testes não apareceu  (utilizar o que está hoje para “Órgão Emissor do RG)

(Retirar número do passaporte)

Estado Civil – em alguns testes não apareceu o estado civil, mas apareceu o regime de bens. 

União Estável: \- falatou este campo (constar opção de sim ou não. Se não for apresentada escritura de união estável, ou certidão de registro de união estável no Registro Civil das Pessoas Naturais ou certidão de registro de união estável no Registro de Imóveis, o campo retorna automaticamente “não”. Retirar a União Estável como opção dentro do campo “Estado Civil” e criar um campo próprio, pois é possível ser solteiro e viver em união estável e ser divorciado e viver em união estável, sendo todas as informações importantes)

Regime de bens do casamento ou da união estável (Para união estável, será preciso ler o documento apresentado, sugerindo-se uso de IA)

Data do casamento (Atenção: hoje o sistema está retornando a data de registro do casamento, o que é errado. O importante é a data do casamento, que é a data da celebração. Esta diferença geralmente ocorre quando o casamento é religioso, pois, nos casamentos civis, como são realizados diretamente no cartório, a data do casamento e do registro é a mesma, mas nos casamentos religiosos é diferente, pois casa-se fora do cartório e depois o casamento é registrado em data diversa. Aqui, o importante é a data do casamento em si, ou seja, da cerimônia, religiosa ou civil, e não a data do registro, que não tem importância)

Data da separação (este dato está nas averbações nas certidões de casamento, se estiver com dificuldade, pode deixar, pois não é essencial agora no MVP. Sugere-se uso de IA para ler a certidão)

Data do divórcio (este dato está nas averbações nas certidões de casamento, se estiver com dificuldade, pode deixar, pois não é essencial agora no MVP. Sugere-se uso de IA para ler a certidão)

Data da união estável (será preciso ler as escrituras ou certidões, sugerindo-se IA)

Pode retirar Número do Passaporte

Nome do Cônjuge ou Companheiro – algumas vezes não apareceu

CEP  (ao se digitar o cep, não está vindo todos os dados, como Cidade. Estão ocorrendo outros bugs também, como perda de informação)

Logradouro

Número

Complemento

Bairro

Cidade

e-mail

Telefone

CNDT (retornar número da CNDT: Certidão nº.)

Data de expedição da CNDT

Hora de expedição da CNDT

Validade da CNDT

Certidão da União \- não retornou dados (Retornar: Negativa ou Positiva com Efeitos de Negativa ou Dispensa pelas Partes. \- Se não for apresentada, constar Dispensa pelas partes)

Data de Emissão da Certidão da União \- não retornou dados

Hora de Emissão da Certidão da União \- não retornou dados

Validade da Certidão da União \- não retornou dados

Código de Controle da Certidão da União \- não retornou dados

\-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/

Página 3

CRIAÇÃO DE ORDEM DE SERVIÇO

**OUTORGANTES \- CONFERÊNCIA E COMPLEMENTAÇÃO**

Confira todos os dados e preencha os campos faltantes. 

PESSOA JURÍDICA

(seguir a seguinte ordem, que é a ordem natural da escritura)

Denominação

CNPJ – aumentar o tamanho do campo

NIRE – aumentar o tamanho do campo

Instrumento Contratual – faltou este campo (Retornar o título do documento, podendo ser, por exemplo: Contrato Social de Constituição da Pessoa Jurídica... Estatuto Social... 3ª Alteração do Contrato Social...., devendo isso ser extraído do documento apresentado, sendo o título do documento)

Junta Comercial ou Registro Civil de Pessoas Jurídicas (Retornar Junta Comercial do Estado de São Paulo \- JUCESP, Junta Comercial do Estado do Rio de Janeiro \- JUCERJ... 2º Ofício de Registro Civil de Pessoas Jurídicas da Comarca da Capital, SP...)

CEP  (ao se digitar o cep, não está vindo todos os dados, como Cidade. Estão ocorrendo outros bugs também, como perda de informação) 

Logradouro 

Número 

Complemento 

Bairro 

Cidade

Data da emissão da Certidão de Registro \- não retornou dados

Número do Registro do Contrato Social ou Estatuto \- não retornou dados

Data da Sessão do Registro do Contrato Social ou Estatuto \- não retornou dados (para os casos de Junta Comercial retornar a data da sessão, para os casos de Registro Civil de Pessoa Jurídica retornar a data do registro)

Data de Expedição da Ficha Cadastral ou da Certidão de Breve Relato

Cláusula Contratual que dispõe sobre a Administração da Pessoa Jurídica \- não retornou dados (retornar o número da cláusula)

\------

Representantes da Pessoa Jurídica  \- Algumas vezes não retornou (Retornar os nomes dos representantes, sendo possível clicar em cada um e, ao fazer isto, aparecem, abaixo do nome, os dados do mesmo, para conferência, sendo possível fechar estes dados, retornando apenas ao nome do representante)

Tipo de Representação: (Retornar: Administrador indicado no Contrato Social – Administrador indicado em Ata – Procurador) 

Cláusula Contratual que indica o Administrador (preencher se houver indicação no contrato)

Data da Ata que indica o Administrador (preencher se houver ata)

Número de Registro da Ata que indica o Administrador (preencher se houver ata e for apresentada a certidão do registro)

Tabelionato da Procuração Pública (preencher se houver procuração)

Data da Procuração Pública (preencher se houver procuração)

Livro da Procuração Pública (preencher se houver procuração)

Páginas da Procuração Pública (preencher se houver procuração)

Data da Expedição da  Certidão da Procuração (se não houver, retornar data do traslado) (preencher se houver procuração)

Nacionalidade 

Profissão   

CPF     

RG   

Órgão Emissor do RG (Atualmente o sistema está indicando o Departamento Nacional de Trânsito, mas está errado. Este campo somente será preenchido quando for apresentada carteira de identidade, onde se extrairá que o órgão emissor do RG é, por exemplo,  a Secretaria de Segurança Pública de um Estado, exemplo: SSP). Está saindo o órgão emissor e o Estado emissor no mesmo campo

Estado Emissor do RG: Está saindo o órgão emissor e o Estado emissor no mesmo campo

Data de Emissão do RG: (constar este campo específico para o RG, diferenciando da data de Emissão da CNH)

CNH:

Órgão Emissor da CNH (utilizar o que está hoje para “Órgão Emissor do RG)

(Retirar número do passaporte)

Estado Civil- este campo está desabilitado (como se trata de representante, não são necessários os dados do casamento ou da união estável, bastando o estado civil)

CEP  (Se não indicar, constar os dados da própria pessoa jurídica \- ao se digitar o cep, não está vindo todos os dados, como Cidade. Estão ocorrendo outros bugs também, como perda de informação)

Logradouro

Número

Complemento

Bairro

Cidade

Estado

e-mail

Telefone

\-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/

(Aqui voltamos a tratar dos dados da pessoa jurídica, especificamente das certidões)

CNDT (retornar número da CNDT: Certidão nº.)

Data de expedição da CNDT

Hora de expedição da CNDT

Validade da CNDT

Certidão da União \- não retornou dados. Está retornando dados da CND do INSS nos campos para a CNDT (Retornar: Negativa ou Positiva com Efeitos de Negativa ou Dispensa pelas Partes. \- Se não for apresentada, constar Dispensa pelas partes). 

Data de Emissão da Certidão da União \- não retornou dados

Hora de Emissão da Certidão da União \- não retornou dados

Validade da Certidão da União \- não retornou dados

Código de Controle da Certidão da União \- não retornou dados

\-------------------------------------------------

Página 4

CRIAÇÃO DE ORDEM DE SERVIÇO

**DOCUMENTOS DOS OUTORGADOS – Constar  OUTORGADOS, e não “OUTORGANDOS” \- Retirar a letra “N”.**  (Mudar a ordem, começando pelos vendedores (outorgantes), pois esta é a ordem natural da escritura a que o escrevente já está acostumado)

Criar um botão denominado “INSTRUÇÕES”. 

Ao clicar, aparecem as instruções abaixo e ao clicar novamente elas são recolhidas. Isso para que as instruções não ocupem muito espaço na tela.

Faça o upload dos documentos de todos os outorgados e seus representantes:

A) De preferência da imagem da Carteira Nacional de Habilitação \- CNH aberta e de forma que todos os dados estejam visíveis. Caso não possua CNH, outro documento com foto pode ser utilizado, como o RG. 

B) Apresente certidão de nascimento ou de casamento e/ou escritura de união estável, registro dessa no RCPN e no Registro de Imóveis, quando houver. 

C) Apresente comprovante de endereço

D) A presente CNDT

E) Apresente CND do INSS

F) Para pessoas jurídicas apresente contrato social atualizado, ficha cadastral atualizada, inscrição no CNPJ, QSA, Ata de Eleição de Administradores e Certidão de Registro, se houver, e procuração, se houver)

(constar o título “**DOCUMENTOS DOS OUTORGADOS**” em negrito e caixa alta e as orientações em fonte bem pequena, de forma que não ocupe espaço e o usuário não precise rolar a tela para baixo para ver toda a tela)

(Será preciso ler certidões de casamento para verificar data do casamento, data de separação e data de divórcio. Estas informações não constam em campos padrões, é preciso ler a certidão e compreender, sugerindo uso de IA)

(também será preciso ler a escritura e o registro da união estável para ler data de escritura, regime de bens e data de registro no Livro e do Registro Civil das Pessoas Naturais e data de registro no Livro 3 do Ofício de Registro de Imóveis)

(também será preciso ler contratos sociais e estatutos de pessoas jurídicas, atas de nomeação de diretores de pessoas jurídicas e procurações, sugerindo uso de IA) 

\-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/

Página 5

CRIAÇÃO DE ORDEM DE SERVIÇO

**OUTORGADOS \- CONFERÊNCIA E COMPLEMENTAÇÃO**

Confira todos os dados e preencha os campos faltantes.

(o mesmo quanto aos outorgantes, fazendo para Pessoa Natural e para Pessoa Jurídica)

\-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/

Página 6

CRIAÇÃO DE ORDEM DE SERVIÇO

**IMÓVEL E NEGÓCIO JURÍDICO** 

Criar um botão denominado “INSTRUÇÕES”. 

Ao clicar, aparecem as instruções abaixo e ao clicar novamente elas são recolhidas. Isso para que as instruções não ocupem muito espaço na tela.

Faça o upload dos documentos dos imóveis e do negócio jurídico:

A) Matrícula

B) Cadastro Municipal

C) Valor Venal Atualizado de Município diverso de São Paulo

D) Valor Venal de Referência Atualizado de Município diverso de São Paulo

E) Certidão Negativa de IPTU atualizada de Município diverso de São Paulo

F) Contrato Preliminar como Promessa de Compra e Venda, se existente

G) Guia de ITBI, se houver

H) Pagamento de ITBI, se houver

|  |
| :---- |

\-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/-/

Página 7

CRIAÇÃO DE ORDEM DE SERVIÇO

**IMÓVEL E NEGÓCIO JURÍDICO \- CONFERÊNCIA E COMPLEMENTAÇÃO**

**Substituir a tela onde pede valor do imóvel e valor pago à vista, dentre outras, por uma tela contendo os dados abaixo**

Apresentar todos os imóveis mencionando “Imóvel de matrícula XXX”, Imóvel de matrícula YYY..., e permitir que se clique no imóvel para abrir os campos abaixo de cada imóvel e depois clicar novamente para esconder os dados. Na sequência da matrícula do imóvel constar um “clique para ver os dados”)

**Dados do imóvel e do Negócio Jurídico**

Imóvel de matrícula XXX \- Valor de alienação (Constar campo para apor o valor de alienação do imóvel) Se no contrato social já tiver o valor de cada imóvel, já retornar este valor enquanto sugestão)

Forma de pagamento (campo para à vista ou Em prestações)

Data de pagamento (Se escolheu à vista, sugerir data da escritura. Se escolheu Em prestações, permitir colocar outra data e ir incluindo mais datas)

Conta de Bancária de Origem do Pagamento (Campo para Conta, Agência, Banco)

Conta Bancária de Destino do Pagamento (Campo para Conta, Agência, Banco)

(uma vez preenchida a forma de pagamento, data de pagamento e contas bancárias para um imóvel, já sugerir os mesmos dados para os demais imóveis)

**\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_**

**Dados do imóvel**

Número da matrícula

Número do Registro de Imóveis \- este é a ordem do registro de imóveis dentro da comarca, podendo ser 1º, 2º, 3º .... até 18º

Cidade do Registro de Imóveis

Estado do Registro de Imóveis

Cadastro Municipal (SQL) \- não considerou a averbação posterior, retirando o número constante na abertura da matrícula do imóvel. Nos testes anteriores estava considerando a averbação posterior na matrícula. Questão de consertar o prompt.

Valor Venal (IPTU) \- não considerou o documento de valor venal apresentado

Valor Venal de Referência (ITBI) \- não considerou o documento de valor venal apresentado

Denominação (Ex: Lote, apartamento, casa, loja... ) 

Área total em m2 (para apartamentos)

Área privativa em m2 (para apartamentos)

Área construída (para casas, prédios, galpões, lojas...)

Logradouro

Número

Complemento

Bairro

Cidade

Estado

Descrição conforme matrícula (o que hoje aparece no campo observações) \- não retornou estes dados

Data de expedição da certidão da matrícula: constar a data que está no final da matrícula como sendo de sua expedição

Existência de ressalvas na certificação final: constar alguma eventual ressalva, como a existência de prenotações em vigência. 

Bryan: Caso a matrícula esteja com data superior a 30 dias da sua expedição, destacar em vermelho para que o escrevente visualize imediatamente que está vencida. Destacar em vermelho na minuta também. 

Proprietários:

1

Nome

Fração ideal (constar 100% se tiver tudo. Se o imóvel for do casal, constar 50% para cada cônjuge) \- não retornou este dado

Registro de aquisição (constar o número do registro da matrícula, ex: R.4, R.2) \- algumas vezes não está retornando o registro correto

Data do registro de aquisição

Título de aquisição \- acertou o título não trouxe todos os dados do mesmo(constar a escritura pública registrada, livro, páginas, data, tabelião, ou o instrumento particular registrado, ou o mandado judicial registrado, a carta de sentença registrada, o formal de partilha registrado)

Dados do proprietário (aqui seria bom constar a possibilidade de expandir os dados e contrair, pra não ficar grande demais. Extrair estes dados da matrícula)

Nacionalidade 

Profissão   

CPF     

RG   

Órgão Emissor do RG \- não retornou este dado

Estado Emissor do RG \- não retornou este dado – o sistema está errando, separar e fazer conserto igual ao feito quanto aos outorgantes/outorgados

Estado Civil – este campo está desativado

União Estável

Regime de bens do casamento ou da união estável 

Data do casamento (pode ser se é anterior ou posterior à Lei n. 6.515/77, pois em muitas matrículas somente consta esta informação, não constando data precisa)

Nome do Cônjuge ou Companheiro 

CEP  

Logradouro

Número

Complemento

Bairro

Cidade

2

Nome

Fração ideal (constar 100% se tiver tudo. Se o imóvel for do casal, constar 50% para cada cônjuge)

Registro de aquisição (constar o número do registro da matrícula, ex: R.4, R.2)

Data do registro de aquisição

Título de aquisição (constar a escritura pública registrada, livro, páginas, data, tabelião, ou o instrumento particular registrado, ou o mandado judicial registrado, a carta de sentença registrada, o formal de partilha registrado)

Dados do proprietário (aqui seria bom constar a possibilidade de expandir os dados e contrair, pra não ficar grande demais. Extrair estes dados da matrícula)

Nacionalidade 

Profissão   

CPF     

RG   

Órgão Emissor do RG 

Estado Emissor do RG

Estado Civil

União Estável

Regime de bens do casamento ou da união estável 

Data do casamento 

Nome do Cônjuge ou Companheiro 

CEP  

Logradouro

Número

Complemento

Bairro

Cidade

Ônus registrado – Constar apenas o título do ônus, ex: Penhora, Hipoteca, Alienação Fiduciária...  (como pode haver mais ônus, seria interessante trazer a informação de todos, em ordem, conforme aparecem na matrícula, mencionando do que se trata e o registro. Ex: Hipoteca de 1º Grau  \- Registro R.2 \- data; Hipoteca de 2º Grau – Registro R.3 \- data; Usufruto – R.3 \- data; Caucão Locatícia \- R.4 \- data; Alienação Fiduciária \- R.5 \- data; Indisponibilidade de Bens – Av.6 \- data; Penhora – R.7 \- data; Sequestro – Av.8 \- data; Área Contaminada – Av.9 \- data😉

Registro do ônus \- criar este campo, retornando nele número do registro da matrícula, ex: R.4, R.2.

Descrição do ônus \- constar aqui o que você já está constando hoje no campo “Onus registrado”. (constar como você já está constando hoje em “outros ônus, trazendo toda a descrição do ônus. Para cada ônus, constar a sua descrição na sequência)

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

(Dados preenchidos pela IA qualificadora)

Prompt:

Se o imóvel foi adquirido onerosamente ou gratuitamente por uma pessoa solteira, separada ou divorciada, não convivente em união estável, considerar esta pessoa como sendo proprietária do imóvel.

Se o imóvel foi adquirido onerosamente por uma pessoa casada, a exemplo por compra e venda, dação em pagamento ou permuta, e o regime de bens do casamento for o da comunhão parcial de bens, considerar ambos os cônjuges enquanto proprietários e cada um sendo proprietário de metade do imóvel. 

Se o imóvel foi adquirido onerosamente ou gratuitamente por ambos os cônjuges, considerar ambos os cônjuges enquanto proprietários e cada um sendo proprietário de metade do imóvel, independentemente do regime de bens do casamento.

Se o imóvel foi adquirido gratuitamente por uma pessoa casada ou pelo casal, a exemplo por doação ou sucessão em decorrência do falecimento de alguém, e o regime de bens do casamento for o da comunhão parcial de bens, considerar apenas o cônjuge que adquiriu como sendo o proprietário. 

Se o imóvel foi adquirido onerosamente ou gratuitamente por uma pessoa casada e o regime de bens do casamento for o da comunhão universal de bens, considerar ambos os cônjuges enquanto proprietários e cada um sendo proprietário de metade do imóvel.

Se o imóvel foi adquirido onerosamente ou gratuitamente por uma pessoa casada e o regime de bens do casamento for o da separação total de bens, considerar apenas o cônjuge que adquiriu como sendo o proprietário.

Se o imóvel foi adquirido enquanto a pessoa era solteira, separada ou viúva e posteriormente a pessoa casou ou passou a conviver em união estável, considerar esta pessoa enquanto proprietária se o regime do casamento for da separação total de bens ou comunhão parcial de bens, e considerar ambos os cônjuges enquanto proprietários se o regime do casamento for da comunhão universal de bens. 

Alienantes do imóvel (constar abaixo os nomes de todas as partes outorgantes)

Se o imóvel ou a parte do mesmo for de propriedade de pessoa jurídica, constar:

Denominação da alienante

Porcentagem Alienada (constar campo para colocar a porcentagem alienada, sugerindo 100% do que tem na matrícula. Ex: se tem tudo, sugerir 100%, se tem 30%, sugerir 30%)

Valor recebido: considerar o valor da transação multiplicado pela fração alienada.

Se  o imóvel ou a parte do mesmo for de propriedade de pessoa solteira não convivente em união estável ou divorciada não convivente em união estável, considerar a pessoa enquanto alienante e constar:

Nome do alienante

Porcentagem Alienada (constar campo para colocar a porcentagem alienada, sugerindo 100% do que tem na matrícula. Ex: se tem tudo, sugerir 100%, se tem 30%, sugerir 30%)

Valor recebido: considerar o valor da transação multiplicado pela fração alienada.

Se o imóvel ou a parte do mesmo for de propriedade de apenas um dos cônjuges ou companheiros e o regime for da comunhão parcial, considerar a pessoa enquanto alienante e considerar o cônjuge ou o companheiro na qualidade de autorizante, constando:

Nome do alienante

Porcentagem Alienada (constar campo para colocar a porcentagem alienada, sugerindo 100% do que tem na matrícula. Ex: se tem todo o imóvel, sugerir 100%, se tem 30%, sugerir 30%)

Valor recebido: considerar o valor da transação multiplicado pela fração alienada.

Nome do cônjuge/companheiro autorizante:

Se o imóvel ou a parte do mesmo for de propriedade de apenas um dos cônjuges ou companheiros e o regime for da separação total de bens, considerar a pessoa enquanto alienante na condição de casado com o cônjuge, o qual não comparece na escritura, constando:

Nome do alienante

Porcentagem Alienada (constar campo para colocar a porcentagem alienada, sugerindo 100% do que tem na matrícula. Ex: se tem todo o imóvel, sugerir 100%, se tem 30%, sugerir 30%)

Valor recebido: considerar o valor da transação multiplicado pela fração alienada.

Se o imóvel ou a parte do mesmo for de propriedade de ambos dos cônjuges ou companheiros devido ao regime de bens, por ser comunhão universal ou adquirido onerosamente na comunhão parcial, constar ambos os cônjuges ou companheiros enquanto alienantes, e constar:

Nome do alienante

Nome do alienante

Porcentagem Alienada (constar campo para colocar a porcentagem alienada, sugerindo 100% do que tem na matrícula, mas considerando 50% para cada um dos cônjuges. Ex: se o casal tem todo o imóvel, sugerir 50% para cada cônjuge, se o casal tem 30%, sugerir 15% para cada cônjuge)

Valor recebido: considerar o valor da transação multiplicado pela fração alienada.

**Adquirentes** (constar abaixo os nomes de todas as partes outorgadas)

Se a adquirente do imóvel ou de propriedade de parte do mesmo for pessoa jurídica, constar:

Denominação da adquirente

Porcentagem Adquirida (constar campo para colocar a porcentagem adquirida, sugerindo fração decorrente de 100 dividido pelo número de adquirentes, considerando o casal um adquirente. Assim, se 2 forem as pessoas adquirentes, sugerir 50% para cada uma)

Valor Pago: considerar o valor da transação multiplicado pela fração adquirida.

Se o adquirente do imóvel ou de parte do mesmo for propriedade de pessoa solteira não convivente em união estável ou divorciada não convivente em união estável, considerar somente a pessoa enquanto adquirente e constar:

Nome do alienante

Porcentagem Adquirida (constar campo para colocar a porcentagem adquirida, sugerindo fração decorrente de 100 dividido pelo número de adquirentes, considerando o casal um adquirente. Assim, se 2 forem as pessoas adquirentes, sugerir 50% para cada uma)

Valor Pago: considerar o valor da transação multiplicado pela fração adquirida.

Se o adquirente do imóvel ou de parte do mesmo for de propriedade de apenas um dos cônjuges ou companheiros e o regime for da comunhão parcial, sendo o imóvel adquirido onerosamente, ou seja, por compra e venda, permuta ou dação em pagamento, constar os dois cônjuges como adquirentes. O mesmo se ambos os cônjuges ou companheiros comparecerem na escritura enquanto adquirentes. O mesmo também se os cônjuges ou companheiros tiverem o regime de bens da comunhão universal. 

Nome do adquirente (constar o nome de um dos cônjuges)

Porcentagem Adquirida (constar campo para colocar a porcentagem adquirida, sugerindo fração decorrente de 100 dividido pelo número de adquirentes, considerando o casal um adquirente, mas dividir o resultado por 2\) 

Nome do adquirente (constar o nome de um dos cônjuges)

Porcentagem Adquirida (constar campo para colocar a porcentagem adquirida, sugerindo fração decorrente de 100 dividido pelo número de adquirentes, considerando o casal um adquirente, mas dividir o resultado por 2\)

Se o adquirente do imóvel ou de parte do mesmo for de propriedade de apenas um dos cônjuges ou companheiros e o regime for da separação total, considerar apena a pessoa como adquirente, na condição de casado com o cônjuge, o qual não comparece na escritura constar:

Nome do adquirente

Porcentagem Adquirida (constar campo para colocar a porcentagem adquirida, sugerindo fração decorrente de 100 dividido pelo número de adquirentes, considerando somente um dos cônjuges como o adquirente

Nome do cônjuge (sugerir o nome do outro cônjuge)

(Uma vez preenchido os campos acima e havendo mais imóveis, já sugerir o preenchimento igual para os demais imóveis)

