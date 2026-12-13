// 100 questões específicas adicionais (25 Química + 25 Português Específico + 25 Matemática + 25 Biologia)
// Estilo banca IMPARH — Professor Efetivo SME Fortaleza
window.SPECIFIC_QUESTION_BANK = [
  // ===================== QUÍMICA (25) =====================
  {
    id: 'q-qui-01',
    discipline: 'Química',
    subject: 'Matéria e Separação de Misturas',
    stem: 'Qual método de separação de misturas é o mais adequado para separar os componentes de uma mistura homogênea líquida formada por água e etanol (pontos de ebulição próximos)?',
    options: ['Filtração simples', 'Decantação', 'Destilação fracionada', 'Levigação'],
    correct: 2,
    explanation: 'A destilação fracionada separa misturas homogêneas de líquidos miscíveis com diferentes pontos de ebulição utilizando coluna de fracionamento.'
  },
  {
    id: 'q-qui-02',
    discipline: 'Química',
    subject: 'Matéria e Separação de Misturas',
    stem: 'Assinale a alternativa que apresenta APENAS fenômenos (transformações) QUÍMICOS.',
    options: [
      'Fusão do gelo e ebulição da água.',
      'Combustão do etanol e enferrujamento do ferro.',
      'Dissolução de sal em água e sublimação da naftalina.',
      'Liquefação do ar e quebra de um copo de vidro.'
    ],
    correct: 1,
    explanation: 'Combustão e oxidação (ferrugem) formam novas substâncias, caracterizando transformações químicas. Mudanças de estado físico e dissolução física não alteram a composição das substâncias.'
  },
  {
    id: 'q-qui-03',
    discipline: 'Química',
    subject: 'Estrutura Atômica e Tabela Periódica',
    stem: 'O modelo atômico que introduziu a ideia de um núcleo pequeno, denso e positivo circundado por elétrons em uma grande região vazia (eletrosfera), a partir do experimento da folha de ouro, foi proposto por:',
    options: ['John Dalton', 'J. J. Thomson', 'Ernest Rutherford', 'Antoine Lavoisier'],
    correct: 2,
    explanation: 'Rutherford (1911) bombardeou uma fina lâmina de ouro com partículas alfa e concluiu que o átomo possui núcleo pequeno, maciço e positivo e extensa eletrosfera.'
  },
  {
    id: 'q-qui-04',
    discipline: 'Química',
    subject: 'Estrutura Atômica e Tabela Periódica',
    stem: 'Dois átomos que possuem o MESMO número atômico (Z) e diferentes números de massa (A), como o Carbono-12 e o Carbono-14, são chamados de:',
    options: ['Isóbaros', 'Isótonos', 'Isótopos', 'Alótropos'],
    correct: 2,
    explanation: 'Isótopos têm mesmo número de prótons (Z) e diferente número de nêutrons (logo diferente massa A). Isóbaros têm mesmo A; isótonos têm mesmo número de nêutrons.'
  },
  {
    id: 'q-qui-05',
    discipline: 'Química',
    subject: 'Estrutura Atômica e Tabela Periódica',
    stem: 'Na Tabela Periódica, considerando os elementos representativos (excluindo gases nobres), a eletronegatividade tende a aumentar:',
    options: [
      'De cima para baixo nos grupos e da direita para a esquerda nos períodos.',
      'De baixo para cima nos grupos e da esquerda para a direita nos períodos.',
      'Apenas de cima para baixo nos metais alcalinos.',
      'Uniformemente da direita para a esquerda em todos os períodos.'
    ],
    correct: 1,
    explanation: 'A eletronegatividade cresce para cima e para a direita na tabela periódica (excluindo gases nobres), sendo o Flúor (F) o elemento mais eletronegativo.'
  },
  {
    id: 'q-qui-06',
    discipline: 'Química',
    subject: 'Ligações Químicas e Interações',
    stem: 'A elevada temperatura de ebulição da água (H₂O) em comparação com o sulfeto de hidrogênio (H₂S), apesar de a água ter menor massa molar, explica-se principalmente pela presença de:',
    options: [
      'Forças de dispersão de London exclusivamente.',
      'Ligações iônicas entre moléculas vizinhas.',
      'Ligações de hidrogênio (pontes de hidrogênio) intermoleculares.',
      'Ligações metálicas entre os átomos de oxigênio.'
    ],
    correct: 2,
    explanation: 'A água forma intensas ligações de hidrogênio (H ligado a F, O ou N), exigindo muito mais energia térmica para passar ao estado gasoso.'
  },
  {
    id: 'q-qui-07',
    discipline: 'Química',
    subject: 'Ligações Químicas e Interações',
    stem: 'Qual é a geometria molecular e a polaridade da molécula de dióxido de carbono (CO₂)?',
    options: [
      'Angular e polar',
      'Linear e apolar',
      'Trigonal plana e polar',
      'Tetraédrica e apolar'
    ],
    correct: 1,
    explanation: 'No CO₂ (O=C=O), não há pares de elétrons livres no carbono central: a geometria é linear e os vetores momento dipolar se anulam, tornando a molécula apolar.'
  },
  {
    id: 'q-qui-08',
    discipline: 'Química',
    subject: 'Funções Inorgânicas e Reações',
    stem: 'Segundo a teoria ácido-base de Brønsted-Lowry, um ácido e uma base definem-se, respectivamente, como espécies químicas capazes de:',
    options: [
      'Doar elétrons e receber elétrons.',
      'Doar próton (H⁺) e receber próton (H⁺).',
      'Liberar apenas OH⁻ e liberar apenas H₃O⁺ em água.',
      'Aumentar o NOX e diminuir o NOX.'
    ],
    correct: 1,
    explanation: 'Para Brønsted-Lowry, ácido é doador de próton (H⁺) e base é receptora de próton (H⁺). Já Lewis define ácido como receptor de par de elétrons e base como doadora de par de elétrons.'
  },
  {
    id: 'q-qui-09',
    discipline: 'Química',
    subject: 'Funções Inorgânicas e Reações',
    stem: 'Qual é o número de oxidação (NOX) do enxofre (S) no ácido sulfúrico (H₂SO₄)?',
    options: ['+2', '+4', '+6', '-2'],
    correct: 2,
    explanation: 'No H₂SO₄: 2(+1) + x + 4(-2) = 0 → 2 + x - 8 = 0 → x = +6.'
  },
  {
    id: 'q-qui-10',
    discipline: 'Química',
    subject: 'Estequiometria e Gases',
    stem: 'Na combustão completa de 1 mol de gás metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O), a quantidade de matéria de água (H₂O) produzida é de:',
    options: ['1 mol', '2 mols', '3 mols', '4 mols'],
    correct: 1,
    explanation: 'Pela proporção estequiométrica balanceada (1 : 2 : 1 : 2), 1 mol de CH₄ produz exatamente 2 mols de H₂O.'
  },
  {
    id: 'q-qui-11',
    discipline: 'Química',
    subject: 'Estequiometria e Gases',
    stem: 'Em uma transformação gasosa a temperatura constante (isotérmica) de um gás ideal, se o volume for reduzido à metade, a pressão do gás:',
    options: [
      'Reduz-se à metade.',
      'Permanece constante.',
      'Dobra de valor.',
      'Quadruplica de valor.'
    ],
    correct: 2,
    explanation: 'Pela Lei de Boyle (P₁V₁ = P₂V₂ a T constante), pressão e volume são inversamente proporcionais: reduzindo V à metade, a pressão dobra.'
  },
  {
    id: 'q-qui-12',
    discipline: 'Química',
    subject: 'Soluções e Propriedades Coligativas',
    stem: 'Dissolvendo-se 20 g de NaOH (massa molar = 40 g/mol) em água suficiente para obter 500 mL (0,5 L) de solução, qual é a concentração em mol/L (molaridade)?',
    options: ['0,5 mol/L', '1,0 mol/L', '2,0 mol/L', '4,0 mol/L'],
    correct: 1,
    explanation: 'n = 20 g / 40 g/mol = 0,5 mol. M = n / V = 0,5 mol / 0,5 L = 1,0 mol/L.'
  },
  {
    id: 'q-qui-13',
    discipline: 'Química',
    subject: 'Soluções e Propriedades Coligativas',
    stem: 'Ao adicionar um soluto não volátil (como sal de cozinha) à água pura, observa-se, em relação à água pura sob mesma pressão:',
    options: [
      'Aumento da pressão de vapor e diminuição do ponto de ebulição.',
      'Diminuição da pressão de vapor, aumento do ponto de ebulição (ebulioscopia) e diminuição do ponto de congelamento (crioscopia).',
      'Aumento simultâneo do ponto de congelamento e da pressão de vapor.',
      'Nenhuma alteração nas temperaturas de mudança de estado.'
    ],
    correct: 1,
    explanation: 'As propriedades coligativas indicam que soluto não volátil reduz a pressão de vapor (tonoscopia), eleva o ponto de ebulição (ebulioscopia) e abaixa o ponto de congelamento (crioscopia).'
  },
  {
    id: 'q-qui-14',
    discipline: 'Química',
    subject: 'Termoquímica e Cinética',
    stem: 'Uma reação química que LIBERA calor para o ambiente (como a combustão) apresenta variação de entalpia (ΔH):',
    options: [
      'Positiva (ΔH > 0), sendo classificada como endotérmica.',
      'Negativa (ΔH < 0), sendo classificada como exotérmica.',
      'Igual a zero (ΔH = 0), sem troca energética.',
      'Sempre igual à energia de ativação.'
    ],
    correct: 1,
    explanation: 'Em reações exotérmicas, a entalpia dos produtos é menor que a dos reagentes (Hprodutos < Hreagentes), portanto ΔH < 0 (liberação de calor).'
  },
  {
    id: 'q-qui-15',
    discipline: 'Química',
    subject: 'Termoquímica e Cinética',
    stem: 'Em relação ao papel de um catalisador em uma reação química, é CORRETO afirmar que ele:',
    options: [
      'Altera o valor do ΔH da reação, tornando-a mais exotérmica.',
      'É totalmente consumido ao final da reação química.',
      'Aumenta a velocidade da reação ao fornecer um caminho alternativo de menor energia de ativação, sem alterar o ΔH nem o rendimento final.',
      'Desloca o equilíbrio químico exclusivamente no sentido dos produtos.'
    ],
    correct: 2,
    explanation: 'O catalisador reduz a energia de ativação (acelerando as reações direta e inversa igualmente), é regenerado ao final e NÃO altera ΔH nem a constante de equilíbrio.'
  },
  {
    id: 'q-qui-16',
    discipline: 'Química',
    subject: 'Equilíbrio Químico e pH',
    stem: 'Na síntese da amônia N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) (ΔH < 0), pelo Princípio de Le Chatelier, o equilíbrio desloca-se para a DIREITA (formação de mais NH₃) quando:',
    options: [
      'Aumenta-se a pressão total (reduzindo o volume) ou diminui-se a temperatura.',
      'Diminui-se a pressão total e aumenta-se a temperatura.',
      'Retira-se N₂(g) do sistema reacional.',
      'Adiciona-se um catalisador sólido de ferro.'
    ],
    correct: 0,
    explanation: 'Do lado esquerdo há 4 mols gasosos e do direito 2 mols: aumentar a pressão desloca para menor volume gasoso (direita). Como a reação direta é exotérmica (ΔH < 0), diminuir a temperatura também favorece a direita.'
  },
  {
    id: 'q-qui-17',
    discipline: 'Química',
    subject: 'Equilíbrio Químico e pH',
    stem: 'Uma solução aquosa a 25 °C apresenta concentração hidrogeniônica [H⁺] = 1,0 × 10⁻⁴ mol/L. Seu pH e seu caráter químico são, respectivamente:',
    options: [
      'pH = 4 — caráter ácido.',
      'pH = 10 — caráter básico.',
      'pH = 4 — caráter básico.',
      'pH = 7 — caráter neutro.'
    ],
    correct: 0,
    explanation: 'pH = -log[H⁺] = -log(10⁻⁴) = 4. Como pH < 7 (a 25 °C), a solução possui caráter ácido.'
  },
  {
    id: 'q-qui-18',
    discipline: 'Química',
    subject: 'Eletroquímica e Radioatividade',
    stem: 'Em uma pilha eletroquímica (célula galvânica, como a pilha de Daniell), qual processo ocorre no ÂNODO e qual ocorre no CÁTODO?',
    options: [
      'Oxidação no ânodo (polo negativo) e redução no cátodo (polo positivo).',
      'Redução no ânodo e oxidação no cátodo.',
      'Oxidação em ambos os eletrodos simultaneamente.',
      'Reação não espontânea movida por fonte elétrica externa.'
    ],
    correct: 0,
    explanation: 'Em qualquer célula eletroquímica, no ânodo ocorre oxidação (perda de elétrons — "AnOx") e no cátodo ocorre redução ("CatRed"). Na pilha (processo espontâneo), o ânodo é o polo negativo e o cátodo é o polo positivo.'
  },
  {
    id: 'q-qui-19',
    discipline: 'Química',
    subject: 'Eletroquímica e Radioatividade',
    stem: 'Uma amostra radioativa de 80 g possui tempo de meia-vida igual a 10 dias. Após 30 dias, a massa restante do radioisótopo original será:',
    options: ['40 g', '20 g', '10 g', '5 g'],
    correct: 2,
    explanation: 'Em 30 dias ocorrem 30 / 10 = 3 meias-vidas: 80 g → 40 g → 20 g → 10 g.'
  },
  {
    id: 'q-qui-20',
    discipline: 'Química',
    subject: 'Química Orgânica',
    stem: 'No composto orgânico propanona (acetona, CH₃–CO–CH₃), qual é a função orgânica presente e a hibridização do carbono da carbonila?',
    options: [
      'Aldeído; hibridização sp³',
      'Cetona; hibridização sp²',
      'Álcool; hibridização sp',
      'Éster; hibridização sp³'
    ],
    correct: 1,
    explanation: 'A carbonila (C=O) ligada a dois carbonos caracteriza uma CETONA. Como o carbono faz uma ligação dupla e duas simples (3 nuvens eletrônicas), sua hibridização é sp².'
  },
  {
    id: 'q-qui-21',
    discipline: 'Química',
    subject: 'Química Orgânica',
    stem: 'O etanol (CH₃–CH₂–OH) e o metoximetano (CH₃–O–CH₃) possuem a mesma fórmula molecular (C₂H₆O), porém pertencem a funções orgânicas diferentes. Esse tipo de isomeria denomina-se:',
    options: [
      'Isomeria de cadeia',
      'Isomeria de função',
      'Isomeria geométrica (cis-trans)',
      'Isomeria óptica'
    ],
    correct: 1,
    explanation: 'Álcool e éter com mesma fórmula molecular (C₂H₆O) representam um par clássico de isomeria plana de função (funcional).'
  },
  {
    id: 'q-qui-22',
    discipline: 'Química',
    subject: 'Química Orgânica',
    stem: 'Para que uma molécula orgânica apresente isomeria óptica com atividade óptica (pares de enantiômeros), a condição clássica mais cobrada em concursos é a presença de:',
    options: [
      'Apenas ligações duplas entre carbonos.',
      'Um carbono assimétrico (quiral), ou seja, ligado a quatro grupos/ligantes diferentes.',
      'Cadeia carbônica obrigatoriamente aromática.',
      'Pelo menos dois átomos de oxigênio.'
    ],
    correct: 1,
    explanation: 'Carbono quiral/assimétrico (sp³ ligado a 4 ligantes distintos) gera imagens especulares não sobreponíveis (enantiômeros) capazes de desviar o plano da luz polarizada.'
  },
  {
    id: 'q-qui-23',
    discipline: 'Química',
    subject: 'Química Orgânica',
    stem: 'A reação entre um ácido carboxílico e um álcool, geralmente catalisada por ácido, produzindo éster e água (essências aromatizantes), é denominada:',
    options: ['Saponificação', 'Esterificação', 'Combustão incompleta', 'Halogenação'],
    correct: 1,
    explanation: 'Ácido carboxílico + Álcool ⇌ Éster + Água é a reação de esterificação (de Fischer). Já saponificação é a hidrólise alcalina de ésteres/triglicerídeos produzindo sabão e glicerol.'
  },
  {
    id: 'q-qui-24',
    discipline: 'Química',
    subject: 'Química Ambiental e Ensino de Química',
    stem: 'A intensificação da chuva ácida em grandes centros urbanos e industriais está diretamente relacionada à emissão atmosférica de óxidos de caráter ácido, especialmente:',
    options: [
      'Cloreto de sódio (NaCl) e gás hélio (He).',
      'Óxidos de enxofre (SO₂/SO₃) e óxidos de nitrogênio (NOₓ), que reagem com a água formando ácidos fortes.',
      'Gás oxigênio (O₂) e gás nitrogênio (N₂) puros.',
      'Hidróxido de cálcio e carbonato de sódio.'
    ],
    correct: 1,
    explanation: 'SO₂/SO₃ e NOₓ reagem com a umidade atmosférica formando H₂SO₄ e HNO₃, reduzindo o pH da chuva abaixo do valor natural (~5,6).'
  },
  {
    id: 'q-qui-25',
    discipline: 'Química',
    subject: 'Química Ambiental e Ensino de Química',
    stem: 'No Ensino de Química alinhado à BNCC e à abordagem CTSA (Ciência, Tecnologia, Sociedade e Ambiente), a experimentação em sala de aula deve ter caráter preferencialmente:',
    options: [
      'Meramente ilustrativo e mecânico, seguindo receitas prontas sem problematização.',
      'Investigativo e contextualizado, articulando os níveis macroscópico, submicroscópico e simbólico (triângulo de Johnstone) para promover a alfabetização científica.',
      'Restrito apenas a laboratórios universitários de alta complexidade.',
      'Desvinculado das questões ambientais e sociais do cotidiano dos alunos.'
    ],
    correct: 1,
    explanation: 'O ensino contemporâneo de Química (BNCC/CTSA) prioriza a experimentação investigativa e a articulação entre fenômenos observáveis (macroscópico), modelos atômico-moleculares (submicroscópico) e linguagem química (simbólico).'
  },

  // ===================== LÍNGUA PORTUGUESA — ESPECÍFICA (25) =====================
  {
    id: 'q-pte-01',
    discipline: 'Português (Específica)',
    subject: 'Linguística e Concepções de Linguagem',
    stem: 'Na perspectiva sociointeracionista (Mikhail Bakhtin), que fundamenta a BNCC e o ensino contemporâneo de Língua Portuguesa, a linguagem é concebida fundamentalmente como:',
    options: [
      'Espelho neutro do pensamento individual isolado.',
      'Código fechado e imutável destinado apenas à decodificação mecânica.',
      'Forma de interação social e prática dialógica historicamente situada.',
      'Lista estática de regras gramaticais normativas.'
    ],
    correct: 2,
    explanation: 'Para Bakhtin (e Geraldi/BNCC), a linguagem é interação dialógica e social: todo enunciado responde a outros enunciados e se constrói na relação entre interlocutores.'
  },
  {
    id: 'q-pte-02',
    discipline: 'Português (Específica)',
    subject: 'Linguística e Concepções de Linguagem',
    stem: 'Na linguística estruturalista de Ferdinand de Saussure, a dicotomia "língua (langue)" e "fala (parole)" distingue, respectivamente:',
    options: [
      'O sistema social, coletivo e convencional de signos; e o uso individual e concreto realizado por cada falante.',
      'A escrita formal acadêmica; e os erros gramaticais populares.',
      'O som isolado; e o significado dicionarizado.',
      'A literatura clássica; e o jornalismo contemporâneo.'
    ],
    correct: 0,
    explanation: 'Em Saussure, langue é o sistema linguístico social/compartilhado; parole é a realização individual, concreta e variável da língua pelos falantes.'
  },
  {
    id: 'q-pte-03',
    discipline: 'Português (Específica)',
    subject: 'Sociolinguística e Variação',
    stem: 'Segundo a Sociolinguística (Marcos Bagno, Stella Maris Bortoni-Ricardo), diante das variedades linguísticas trazidas pelos estudantes à escola, cabe ao professor de Língua Portuguesa:',
    options: [
      'Estigmatizar e proibir a variedade popular do estudante como "português errado".',
      'Respeitar a variedade de origem do aluno, combater o preconceito linguístico e ampliar seu repertório para que domine também a norma-padrão em situações formais (adequação situacional).',
      'Abandonar completamente o ensino da norma culta escrita.',
      'Corrigir apenas a pronúncia regional dos alunos nordestinos.'
    ],
    correct: 1,
    explanation: 'A pedagogia da variação linguística substitui a noção excludente de "certo/errado" pelo princípio de adequação ao contexto comunicativo, garantindo acesso democrático à norma de prestígio sem apagar a identidade do estudante.'
  },
  {
    id: 'q-pte-04',
    discipline: 'Português (Específica)',
    subject: 'Sociolinguística e Variação',
    stem: 'A diferença vocabular entre "macaxeira" (Nordeste), "aipim" (Sudeste) e "mandioca" (Centro-Oeste/Sul) exemplifica um caso de variação linguística:',
    options: [
      'Diacrônica (histórica)',
      'Diatópica (geográfica ou regional)',
      'Diafásica (situacional)',
      'Diastrática exclusivamente etária'
    ],
    correct: 1,
    explanation: 'Variação diatópica = geográfica/regional; diacrônica = histórica (tempo); diastrática = social (faixa etária, escolaridade, grupo); diafásica = situacional/estilística (formal vs. informal).'
  },
  {
    id: 'q-pte-05',
    discipline: 'Português (Específica)',
    subject: 'Fonologia e Morfologia Avançada',
    stem: 'Assinale a alternativa em que a palavra apresenta exatamente o MESMO número de letras e de fonemas.',
    options: ['chuva', 'táxi', 'porta', 'guerra'],
    correct: 2,
    explanation: '"Porta" tem 5 letras e 5 fonemas (/p-o-r-t-a/). "Chuva" tem dígrafo ch (5 letras, 4 fonemas); "táxi" tem dífono x=/ks/ (4 letras, 5 fonemas); "guerra" tem dígrafos gu e rr (6 letras, 4 fonemas).'
  },
  {
    id: 'q-pte-06',
    discipline: 'Português (Específica)',
    subject: 'Fonologia e Morfologia Avançada',
    stem: 'As palavras "entardecer", "infelizmente" e "girassol" são formadas, respectivamente, pelos processos de:',
    options: [
      'Derivação parassintética, derivação prefixal e sufixal, e composição por justaposição.',
      'Composição por aglutinação, derivação regressiva e hibridismo.',
      'Derivação sufixal, derivação imprópria e abreviação.',
      'Derivação prefixal, derivação parassintética e composição por aglutinação.'
    ],
    correct: 0,
    explanation: '"Entardecer" exige prefixo + sufixo simultaneamente (parassíntese: não existe "entarde" nem "tardecer"); "infelizmente" admite "infeliz" e "felizmente" (prefixal e sufixal); "girassol" une "gira + sol" sem perda fonética (justaposição).'
  },
  {
    id: 'q-pte-07',
    discipline: 'Português (Específica)',
    subject: 'Gramática Avançada e Sintaxe',
    stem: 'Na frase "Os alunos que estudaram os gêneros textuais obtiveram ótima nota", a retirada das vírgulas (sem isolar a oração adjetiva) indica semanticamente que:',
    options: [
      'TODOS os alunos da turma estudaram os gêneros textuais.',
      'APENAS uma parte dos alunos (os que estudaram os gêneros textuais) obteve ótima nota (oração adjetiva restritiva).',
      'A oração tem valor causal.',
      'Há erro de pontuação obrigatório.'
    ],
    correct: 1,
    explanation: 'A oração subordinada adjetiva restritiva (sem vírgulas) delimita/restringe o conjunto do antecedente; já a explicativa (entre vírgulas) generaliza a característica a todos os elementos do conjunto.'
  },
  {
    id: 'q-pte-08',
    discipline: 'Português (Específica)',
    subject: 'Gramática Avançada e Sintaxe',
    stem: 'Assinale a alternativa em que o "se" atua como ÍNDICE DE INDETERMINAÇÃO DO SUJEITO.',
    options: [
      'Construíram-se novas bibliotecas nas escolas municipais.',
      'Precisa-se de mediadores de leitura nas turmas de 6º ano.',
      'Os estudantes prepararam-se para o sarau literário.',
      'Não se vendem livros didáticos na escola pública.'
    ],
    correct: 1,
    explanation: 'Com verbo transitivo indireto ("precisar de"), intransitivo ou de ligação, o "se" é índice de indeterminação do sujeito e o verbo fica invariavelmente na 3ª pessoa do singular. Em A e D, é pronome apassivador; em C, pronome reflexivo.'
  },
  {
    id: 'q-pte-09',
    discipline: 'Português (Específica)',
    subject: 'Semântica, Pragmática e Estilística',
    stem: 'Na frase "Pedro deixou de fumar no mês passado", o fato de que "Pedro fumava antes do mês passado" constitui um:',
    options: [
      'Pressuposto (marcado linguisticamente pelo verbo "deixar de").',
      'Erro de coerência interna.',
      'Pleonasmo vicioso.',
      'Discurso direto.'
    ],
    correct: 0,
    explanation: 'Pressupostos são informações implícitas acionadas por marcas linguísticas explícitas (como "deixar de", "ainda", "já"), permanecendo verdadeiras mesmo se a frase for negada.'
  },
  {
    id: 'q-pte-10',
    discipline: 'Português (Específica)',
    subject: 'Semântica, Pragmática e Estilística',
    stem: 'Na frase "Li Machado de Assis e ouvi Luiz Gonzaga no fim de semana", empregou-se a figura de linguagem denominada:',
    options: ['Metáfora', 'Metonímia', 'Antítese', 'Hipérbole'],
    correct: 1,
    explanation: 'Substituir a obra pelo nome do autor ("ler Machado de Assis" = ler a obra de Machado) é um caso clássico de metonímia (relação de contiguidade).'
  },
  {
    id: 'q-pte-11',
    discipline: 'Português (Específica)',
    subject: 'Linguística Textual e Gêneros',
    stem: 'Segundo Luiz Antônio Marcuschi, qual é a diferença fundamental entre TIPO TEXTUAL e GÊNERO TEXTUAL?',
    options: [
      'São sinônimos exatos na linguística textual.',
      'Tipos textuais são constructos teóricos limitados (cerca de meia dúzia: narração, argumentação, exposição, descrição, injunção); gêneros textuais são realizações sociocomunicativas concretas e inúmeras (notícia, crônica, e-mail, podcast, bula).',
      'Gêneros textuais existem apenas na literatura escrita em verso.',
      'Tipos textuais mudam diariamente conforme as redes sociais, enquanto gêneros são fixos.'
    ],
    correct: 1,
    explanation: 'Marcuschi define tipos textuais pelas propriedades linguísticas/estruturais (conjunto restrito) e gêneros textuais pelas práticas sócio-históricas concretas do cotidiano (conjunto aberto e dinâmico).'
  },
  {
    id: 'q-pte-12',
    discipline: 'Português (Específica)',
    subject: 'Linguística Textual e Gêneros',
    stem: 'Na Linguística Textual (Beaugrande & Dressler; Ingedore Koch), além da coesão e da coerência (centrados no texto), os fatores pragmáticos de textualidade centrados nos usuários são:',
    options: [
      'Ortografia, acentuação, crase, pontuação e caligrafia.',
      'Intencionalidade, aceitabilidade, situacionalidade, informatividade e intertextualidade.',
      'Sujeito, predicado, adjunto, aposto e vocativo.',
      'Rima, métrica, estrofe, ritmo e aliteração.'
    ],
    correct: 1,
    explanation: 'Os 7 fatores de textualidade são: coesão e coerência + os 5 fatores pragmáticos (intencionalidade, aceitabilidade, situacionalidade, informatividade e intertextualidade).'
  },
  {
    id: 'q-pte-13',
    discipline: 'Português (Específica)',
    subject: 'Linguística Textual e Gêneros',
    stem: 'Quando um autor recria um poema famoso (como "Canção do Exílio", de Gonçalves Dias) com tom crítico, humorístico ou subversivo, invertendo ou ressignificando seu sentido original, ocorre uma intertextualidade do tipo:',
    options: ['Paráfrase', 'Paródia', 'Epígrafe literal', 'Cópia diplomática'],
    correct: 1,
    explanation: 'A paródia subverte/critica/ironiza o texto-fonte ("canto paralelo" com desvio ideológico ou humorístico); já a paráfrase reafirma o sentido original com outras palavras.'
  },
  {
    id: 'q-pte-14',
    discipline: 'Português (Específica)',
    subject: 'Linguística Textual e Gêneros',
    stem: 'O método de "Sequência Didática" proposto por Joaquim Dolz e Bernard Schneuwly para o ensino de gêneros orais e escritos organiza-se nas etapas:',
    options: [
      'Ditado inicial, cópia do quadro e prova gramatical isolada.',
      'Apresentação da situação, produção inicial, módulos de trabalho sobre as dificuldades identificadas e produção final.',
      'Leitura silenciosa seguida apenas de resumo mecânico.',
      'Exposição teórica de regras sem produção textual dos alunos.'
    ],
    correct: 1,
    explanation: 'A Sequência Didática (Escola de Genebra — Dolz, Noverraz e Schneuwly) parte da produção inicial diagnóstica, trabalha módulos direcionados às dificuldades reais do gênero e culmina na produção final.'
  },
  {
    id: 'q-pte-15',
    discipline: 'Português (Específica)',
    subject: 'Alfabetização, Letramento e Multiletramentos',
    stem: 'Segundo Magda Soares, embora indissociáveis e interdependentes, alfabetização e letramento diferenciam-se porque:',
    options: [
      'Alfabetização refere-se à apropriação do sistema alfabético-ortográfico (ler e escrever), enquanto letramento diz respeito ao uso competente e crítico da leitura e escrita nas práticas sociais.',
      'Letramento significa apenas aprender a assinar o próprio nome.',
      'Alfabetização ocorre apenas no Ensino Médio e letramento apenas na creche.',
      'Um processo exclui necessariamente o outro.'
    ],
    correct: 0,
    explanation: 'Magda Soares cunhou a expressão "alfabetizar letrando": alfabetizar é dominar o código escrito; letrar é inserir o sujeito nas práticas sociais reais de leitura e escrita.'
  },
  {
    id: 'q-pte-16',
    discipline: 'Português (Específica)',
    subject: 'Alfabetização, Letramento e Multiletramentos',
    stem: 'A Pedagogia dos Multiletramentos (Grupo de Nova Londres; Roxane Rojo no Brasil) destaca dois "multi" essenciais para a escola contemporânea:',
    options: [
      'Multiplicidade de provas escritas e multiplicidade de livros didáticos impressos.',
      'Multiplicidade cultural das populações e multiplicidade semiótica/modal de linguagens (verbal, visual, sonora, digital/hipermidiática).',
      'Apenas o ensino de múltiplos idiomas estrangeiros.',
      'Substituição completa da língua escrita por emojis.'
    ],
    correct: 1,
    explanation: 'Multiletramentos (Rojo) unem diversidade cultural (culturas locais, juvenis, eruditas e populares) + multimodalidade (textos que combinam palavra, imagem, áudio, vídeo e hiperlinks).'
  },
  {
    id: 'q-pte-17',
    discipline: 'Português (Específica)',
    subject: 'Literatura Brasileira e Cearense',
    stem: 'O escritor cearense José de Alencar, maior nome da prosa romântica brasileira, produziu romances em diferentes vertentes (indianista, urbano, regionalista e histórico). Assinale a alternativa com obras de José de Alencar:',
    options: [
      'Memórias Póstumas de Brás Cubas e Dom Casmurro.',
      'Iracema, O Guarani e Senhora.',
      'O Quinze e As Três Marias.',
      'Vidas Secas e São Bernardo.'
    ],
    correct: 1,
    explanation: 'José de Alencar (nascido em Messejana, Fortaleza) escreveu "Iracema", "O Guarani" (indianistas), "Senhora", "Lucíola" (urbanos) e "O Sertanejo" (regionalista).'
  },
  {
    id: 'q-pte-18',
    discipline: 'Português (Específica)',
    subject: 'Literatura Brasileira e Cearense',
    stem: 'Publicado em 1930, o romance "O Quinze", marco da 2ª fase do Modernismo (Romance Regionalista de 30) que retrata a seca de 1915 no Ceará, foi escrito por:',
    options: [
      'Clarice Lispector',
      'Cecília Meireles',
      'Rachel de Queiroz',
      'Lygia Fagundes Telles'
    ],
    correct: 2,
    explanation: 'A escritora cearense Rachel de Queiroz estreou aos 19 anos com "O Quinze" (1930), obra fundamental do regionalismo de 30, e foi a primeira mulher eleita para a Academia Brasileira de Letras.'
  },
  {
    id: 'q-pte-19',
    discipline: 'Português (Específica)',
    subject: 'Literatura Brasileira e Cearense',
    stem: 'Sobre o Realismo brasileiro, inaugurado por Machado de Assis em 1881 com "Memórias Póstumas de Brás Cubas", assinale a característica CORRETA.',
    options: [
      'Idealização amorosa extrema, escapismo e herói perfeito.',
      'Análise psicológica profunda, ironia fina, crítica às hipocrisias burguesas e narrador frequentemente não confiável.',
      'Exaltação exclusiva da natureza selvagem e do indígena idealizado.',
      'Linguagem rebuscada barroca centrada no conflito fé vs. pecado.'
    ],
    correct: 1,
    explanation: 'Machado de Assis rompe com a idealização romântica trazendo ironia, metalinguagem, digressões, crítica social e análise psicológica aguda.'
  },
  {
    id: 'q-pte-20',
    discipline: 'Português (Específica)',
    subject: 'Literatura Brasileira e Cearense',
    stem: 'Na narrativa literária, o recurso em que a voz do narrador em 3ª pessoa funde-se sutilmente aos pensamentos e falas da personagem, sem travessão, aspas ou verbos introdutórios de dizer, é o:',
    options: [
      'Discurso direto',
      'Discurso indireto livre',
      'Monólogo dramático teatral',
      'Texto puramente descritivo'
    ],
    correct: 1,
    explanation: 'O discurso indireto livre (muito usado por Graciliano Ramos em "Vidas Secas" e Clarice Lispector) mescla sutilmente a perspectiva do narrador com a subjetividade da personagem.'
  },
  {
    id: 'q-pte-21',
    discipline: 'Português (Específica)',
    subject: 'Letramento Literário',
    stem: 'Na proposta de Letramento Literário de Rildo Cosson, a "sequência básica" para trabalhar a obra literária na escola básica compõe-se de quatro passos:',
    options: [
      'Resumo da internet, questionário de datas, prova de biografia e nota.',
      'Motivação, introdução, leitura (com intervalos) e interpretação.',
      'Análise sintática de todas as frases do poema, sem discussão de sentidos.',
      'Decoreba de características de escolas literárias sem ler os textos.'
    ],
    correct: 1,
    explanation: 'Rildo Cosson ("Letramento Literário: teoria e prática") estrutura a sequência básica em: 1) Motivação; 2) Introdução; 3) Leitura (acompanhada com intervalos); 4) Interpretação (construção e externalização de sentidos).'
  },
  {
    id: 'q-pte-22',
    discipline: 'Português (Específica)',
    subject: 'BNCC e Ensino de Língua Portuguesa',
    stem: 'Na BNCC do Ensino Fundamental, o componente curricular de Língua Portuguesa organiza-se em torno de QUATRO eixos integradores de práticas de linguagem:',
    options: [
      'Ortografia, Morfologia, Sintaxe e Redação dissertativa.',
      'Leitura/Escuta, Produção de Textos (escritos e multissemióticos), Oralidade e Análise Linguística/Semiótica.',
      'Literatura Europeia, Gramática Histórica, Latim e Oratória.',
      'Cópia, Ditado, Interpretação literal e Caligrafia.'
    ],
    correct: 1,
    explanation: 'Os 4 eixos da BNCC de Língua Portuguesa são exatamente: Leitura/Escuta, Produção de Textos, Oralidade e Análise Linguística/Semiótica — todos articulados a partir do texto como unidade de trabalho.'
  },
  {
    id: 'q-pte-23',
    discipline: 'Português (Específica)',
    subject: 'BNCC e Ensino de Língua Portuguesa',
    stem: 'Nos Anos Finais do Ensino Fundamental (6º ao 9º ano), a BNCC organiza as práticas de Língua Portuguesa em quatro Campos de Atuação:',
    options: [
      'Campo artístico-literário, Campo das práticas de estudo e pesquisa, Campo jornalístico-midiático e Campo de atuação na vida pública.',
      'Campo gramatical, Campo ortográfico, Campo fonético e Campo sintático.',
      'Campo científico exato, Campo desportivo, Campo comercial e Campo militar.',
      'Apenas Campo literário e Campo gramatical.'
    ],
    correct: 0,
    explanation: 'Nos Anos Finais, a BNCC define exatamente esses 4 campos de atuação: Artístico-literário, Práticas de estudo e pesquisa, Jornalístico-midiático e Atuação na vida pública.'
  },
  {
    id: 'q-pte-24',
    discipline: 'Português (Específica)',
    subject: 'BNCC e Ensino de Língua Portuguesa',
    stem: 'Na perspectiva de Irandé Antunes e João Wanderley Geraldi, a "prática de análise linguística" difere do ensino tradicional de gramática porque:',
    options: [
      'Abole completamente qualquer reflexão sobre a língua.',
      'Parte dos textos lidos e produzidos pelos estudantes, refletindo sobre os recursos expressivos e gramaticais a serviço dos efeitos de sentido e da reescrita, em vez de frases soltas descontextualizadas.',
      'Foca apenas na classificação mecânica de nomenclaturas raras.',
      'Exige que o aluno memorize todas as exceções ortográficas antes de escrever um texto.'
    ],
    correct: 1,
    explanation: 'Para Geraldi e Antunes, a análise linguística substitui a gramática descontextualizada pela reflexão epilinguística e metalinguística vinculada à leitura, produção e reescrita de textos reais.'
  },
  {
    id: 'q-pte-25',
    discipline: 'Português (Específica)',
    subject: 'BNCC e Ensino de Língua Portuguesa',
    stem: 'Na avaliação formativa da produção textual (redação) na escola básica, a prática pedagógica mais coerente com a BNCC e o DCRC Ceará é:',
    options: [
      'Apenas sublinhar erros ortográficos em vermelho e atribuir uma nota final sem retorno.',
      'Tratar a escrita como processo (planejamento, escrita, revisão e reescrita), oferecendo bilhetes/devolutivas interativas sobre adequação ao gênero, coerência, coesão e aspectos linguísticos.',
      'Avaliar exclusivamente a beleza da caligrafia e o número de linhas.',
      'Proibir que o aluno reescreva seu próprio texto.'
    ],
    correct: 1,
    explanation: 'A escrita é um processo recursivo (planejar → rascunhar → revisar → reescrever); a correção interativa/textual-interativa (Ruiz) dialoga com o aluno para que ele compreenda e aprimore seu texto.'
  },

  // ===================== MATEMÁTICA (25) =====================
  {
    id: 'q-mat-01',
    discipline: 'Matemática',
    subject: 'Números e Álgebra',
    stem: 'Assinale a alternativa que apresenta APENAS números IRRACIONAIS.',
    options: [
      '0,333... ; √9 ; π',
      '√2 ; π ; √5',
      '3/4 ; -7 ; √16',
      '0,25 ; 2,141414... ; √3'
    ],
    correct: 1,
    explanation: 'Números irracionais têm representação decimal infinita e não periódica (√2, π, √5). Dízimas periódicas (0,333..., 2,1414...), frações e raízes exatas (√9 = 3, √16 = 4) são racionais.'
  },
  {
    id: 'q-mat-02',
    discipline: 'Matemática',
    subject: 'Números e Álgebra',
    stem: 'Três ônibus passam em frente a uma escola municipal a cada 12 min, 15 min e 20 min, respectivamente. Se passaram juntos às 7h00, voltarão a passar juntos pela próxima vez às:',
    options: ['7h30', '7h45', '8h00', '8h20'],
    correct: 2,
    explanation: 'MMC(12, 15, 20) = 60 minutos (1 hora). Logo, passarão juntos novamente às 7h00 + 1h = 8h00.'
  },
  {
    id: 'q-mat-03',
    discipline: 'Matemática',
    subject: 'Números e Álgebra',
    stem: 'Um material didático custava R$ 200,00. Recebeu um aumento de 10% e, em seguida, um desconto de 10% sobre o novo preço. O preço final do material passou a ser:',
    options: ['R$ 200,00', 'R$ 198,00', 'R$ 196,00', 'R$ 202,00'],
    correct: 1,
    explanation: 'Aumento de 10%: 200 × 1,10 = R$ 220,00. Desconto de 10% sobre 220: 220 × 0,90 = R$ 198,00.'
  },
  {
    id: 'q-mat-04',
    discipline: 'Matemática',
    subject: 'Números e Álgebra',
    stem: 'Um capital de R$ 2.000,00 aplicado a juros compostos à taxa de 10% ao ano, durante 2 anos, gera um montante de:',
    options: ['R$ 2.400,00', 'R$ 2.420,00', 'R$ 2.200,00', 'R$ 2.500,00'],
    correct: 1,
    explanation: 'M = C(1 + i)^t = 2000 × (1,1)² = 2000 × 1,21 = R$ 2.420,00.'
  },
  {
    id: 'q-mat-05',
    discipline: 'Matemática',
    subject: 'Números e Álgebra',
    stem: 'A soma e o produto das raízes da equação do 2º grau x² - 7x + 12 = 0 são, respectivamente:',
    options: ['7 e 12', '-7 e 12', '7 e -12', '12 e 7'],
    correct: 0,
    explanation: 'Pelas Relações de Girard: Soma = -b/a = 7/1 = 7; Produto = c/a = 12/1 = 12 (raízes 3 e 4).'
  },
  {
    id: 'q-mat-06',
    discipline: 'Matemática',
    subject: 'Funções e Sequências',
    stem: 'Dada a função afim f(x) = 3x - 12, qual é a raiz (zero) da função e onde o gráfico corta o eixo das ordenadas (eixo y)?',
    options: [
      'Raiz x = 4 e corta o eixo y em (0, -12).',
      'Raiz x = -4 e corta o eixo y em (0, 12).',
      'Raiz x = 3 e corta o eixo y em (0, -12).',
      'Raiz x = 12 e corta o eixo y em (0, 3).'
    ],
    correct: 0,
    explanation: 'Raiz: 3x - 12 = 0 → x = 4. Interseção com eixo y: f(0) = -12 → ponto (0, -12).'
  },
  {
    id: 'q-mat-07',
    discipline: 'Matemática',
    subject: 'Funções e Sequências',
    stem: 'Qual é o valor MÁXIMO atingido pela função quadrática f(x) = -x² + 6x - 5?',
    options: ['3', '4', '5', '9'],
    correct: 1,
    explanation: 'Como a = -1 < 0, há ponto de máximo no vértice: x_v = -b/(2a) = -6/(-2) = 3. Logo, y_v = f(3) = -(3)² + 6(3) - 5 = -9 + 18 - 5 = 4.'
  },
  {
    id: 'q-mat-08',
    discipline: 'Matemática',
    subject: 'Funções e Sequências',
    stem: 'Resolvendo a equação exponencial 2^(x + 1) = 32, encontra-se para x o valor:',
    options: ['3', '4', '5', '6'],
    correct: 1,
    explanation: '32 = 2⁵. Logo 2^(x + 1) = 2⁵ → x + 1 = 5 → x = 4.'
  },
  {
    id: 'q-mat-09',
    discipline: 'Matemática',
    subject: 'Funções e Sequências',
    stem: 'Sabendo que log₁₀(2) ≈ 0,30 e log₁₀(3) ≈ 0,48, o valor aproximado de log₁₀(12) é:',
    options: ['0,78', '0,90', '1,08', '1,26'],
    correct: 2,
    explanation: '12 = 2² × 3. Logo log(12) = 2·log(2) + log(3) ≈ 2(0,30) + 0,48 = 0,60 + 0,48 = 1,08.'
  },
  {
    id: 'q-mat-10',
    discipline: 'Matemática',
    subject: 'Funções e Sequências',
    stem: 'Em uma Progressão Aritmética (PA) de primeiro termo a₁ = 5 e razão r = 3, qual é a soma dos seus 10 primeiros termos?',
    options: ['160', '185', '190', '210'],
    correct: 1,
    explanation: 'a₁₀ = 5 + 9×3 = 32. S₁₀ = (a₁ + a₁₀) × 10 / 2 = (5 + 32) × 5 = 37 × 5 = 185.'
  },
  {
    id: 'q-mat-11',
    discipline: 'Matemática',
    subject: 'Funções e Sequências',
    stem: 'A soma dos infinitos termos da Progressão Geométrica (PG) decrescente (8, 4, 2, 1, 1/2, ...) é igual a:',
    options: ['12', '15', '16', '20'],
    correct: 2,
    explanation: 'Para PG infinita com |q| < 1: S_∞ = a₁ / (1 - q). Aqui a₁ = 8 e q = 1/2 → S_∞ = 8 / (1 - 1/2) = 8 / (1/2) = 16.'
  },
  {
    id: 'q-mat-12',
    discipline: 'Matemática',
    subject: 'Álgebra Linear',
    stem: 'O determinante da matriz 2×2 A = [[4, 3], [2, 5]] é igual a:',
    options: ['14', '20', '26', '-14'],
    correct: 0,
    explanation: 'det(A) = (4 × 5) - (3 × 2) = 20 - 6 = 14.'
  },
  {
    id: 'q-mat-13',
    discipline: 'Matemática',
    subject: 'Geometria Plana e Trigonometria',
    stem: 'Um triângulo retângulo possui catetos medindo 6 cm e 8 cm. A medida da hipotenusa e a área desse triângulo são, respectivamente:',
    options: [
      '10 cm e 24 cm²',
      '10 cm e 48 cm²',
      '14 cm e 24 cm²',
      '12 cm e 30 cm²'
    ],
    correct: 0,
    explanation: 'Por Pitágoras: h² = 6² + 8² = 36 + 64 = 100 → h = 10 cm. Área = (6 × 8) / 2 = 24 cm².'
  },
  {
    id: 'q-mat-14',
    discipline: 'Matemática',
    subject: 'Geometria Plana e Trigonometria',
    stem: 'Qual é a soma dos ângulos internos de um hexágono convexo (polígono de 6 lados)?',
    options: ['540°', '720°', '900°', '1080°'],
    correct: 1,
    explanation: 'S_i = (n - 2) × 180°. Para n = 6: (6 - 2) × 180° = 4 × 180° = 720°.'
  },
  {
    id: 'q-mat-15',
    discipline: 'Matemática',
    subject: 'Geometria Plana e Trigonometria',
    stem: 'Se um ângulo agudo α de um triângulo retângulo satisfaz sen(α) = 3/5, então o valor de cos(α) é:',
    options: ['1/5', '2/5', '4/5', '5/4'],
    correct: 2,
    explanation: 'Pela relação fundamental sen²(α) + cos²(α) = 1: (3/5)² + cos²(α) = 1 → cos²(α) = 1 - 9/25 = 16/25 → cos(α) = 4/5 (pois α é agudo).'
  },
  {
    id: 'q-mat-16',
    discipline: 'Matemática',
    subject: 'Geometria Espacial e Analítica',
    stem: 'Pela Relação de Euler para poliedros convexos (V - A + F = 2), um poliedro convexo com 8 vértices e 6 faces possui quantas arestas?',
    options: ['10 arestas', '12 arestas', '14 arestas', '16 arestas'],
    correct: 1,
    explanation: 'V - A + F = 2 → 8 - A + 6 = 2 → 14 - A = 2 → A = 12 arestas (como um cubo/hexaedro).'
  },
  {
    id: 'q-mat-17',
    discipline: 'Matemática',
    subject: 'Geometria Espacial e Analítica',
    stem: 'Um cilindro circular reto tem raio da base r = 3 cm e altura h = 10 cm. Usando π ≈ 3,14, seu volume é:',
    options: ['94,2 cm³', '188,4 cm³', '282,6 cm³', '314,0 cm³'],
    correct: 2,
    explanation: 'V = π · r² · h = 3,14 × 3² × 10 = 3,14 × 90 = 282,6 cm³.'
  },
  {
    id: 'q-mat-18',
    discipline: 'Matemática',
    subject: 'Geometria Espacial e Analítica',
    stem: 'No plano cartesiano, qual é a distância entre os pontos A(1, 2) e B(4, 6)?',
    options: ['4', '5', '6', '7'],
    correct: 1,
    explanation: 'd = √[(4 - 1)² + (6 - 2)²] = √(3² + 4²) = √(9 + 16) = √25 = 5.'
  },
  {
    id: 'q-mat-19',
    discipline: 'Matemática',
    subject: 'Combinatória, Probabilidade e Estatística',
    stem: 'De quantas maneiras diferentes uma comissão de 3 professores (sem distinção de cargos) pode ser escolhida entre 6 professores disponíveis?',
    options: ['18', '20', '60', '120'],
    correct: 1,
    explanation: 'Como a ordem não importa, usamos Combinação: C(6,3) = 6! / (3! · 3!) = (6 × 5 × 4) / (3 × 2 × 1) = 20.'
  },
  {
    id: 'q-mat-20',
    discipline: 'Matemática',
    subject: 'Combinatória, Probabilidade e Estatística',
    stem: 'Ao lançar um dado honesto de 6 faces (1 a 6), qual é a probabilidade de obter um número PRIMO?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    correct: 2,
    explanation: 'Os números primos de 1 a 6 são {2, 3, 5} — lembre-se que 1 NÃO é primo! Logo são 3 casos favoráveis em 6 possíveis: 3/6 = 1/2 (50%).'
  },
  {
    id: 'q-mat-21',
    discipline: 'Matemática',
    subject: 'Combinatória, Probabilidade e Estatística',
    stem: 'Considere as notas de um aluno: 6, 8, 5, 9 e 7. A média aritmética e a mediana dessas 5 notas são, respectivamente:',
    options: ['7 e 7', '7 e 5', '7,5 e 7', '6,5 e 8'],
    correct: 0,
    explanation: 'Média = (6 + 8 + 5 + 9 + 7) / 5 = 35 / 5 = 7. Ordenando os dados: (5, 6, 7, 8, 9), o termo central (mediana) também é 7.'
  },
  {
    id: 'q-mat-22',
    discipline: 'Matemática',
    subject: 'Educação Matemática e BNCC',
    stem: 'Na BNCC do Ensino Fundamental, o componente curricular Matemática organiza-se em CINCO unidades temáticas. Assinale a alternativa CORRETA:',
    options: [
      'Aritmética, Cálculo, Trigonometria, Lógica e Finanças.',
      'Números, Álgebra, Geometria, Grandezas e Medidas, e Probabilidade e Estatística.',
      'Equações, Funções, Matrizes, Vetores e Polinômios.',
      'Tabuada, Frações, Porcentagem, Áreas e Gráficos.'
    ],
    correct: 1,
    explanation: 'A BNCC organiza a Matemática do Ensino Fundamental exatamente em 5 unidades temáticas: Números, Álgebra, Geometria, Grandezas e Medidas, e Probabilidade e Estatística.'
  },
  {
    id: 'q-mat-23',
    discipline: 'Matemática',
    subject: 'Educação Matemática e BNCC',
    stem: 'Na Educação Matemática, a tendência proposta por Ubiratan D’Ambrosio que valoriza os saberes e práticas matemáticas produzidos por diferentes grupos culturais e comunidades é denominada:',
    options: [
      'Matemática Moderna Formalista',
      'Etnomatemática',
      'Tecnicismo Algorítmico',
      'Inatismo Numérico'
    ],
    correct: 1,
    explanation: 'Ubiratan D’Ambrosio é o grande expoente mundial da Etnomatemática, que reconhece e dialoga com a matemática praticada nos diversos contextos socioculturais.'
  },
  {
    id: 'q-mat-24',
    discipline: 'Matemática',
    subject: 'Educação Matemática e BNCC',
    stem: 'Segundo George Polya, em sua obra clássica sobre Resolução de Problemas na Matemática, as quatro etapas fundamentais para resolver um problema são:',
    options: [
      'Decorar a fórmula, substituir números, entregar a prova e esquecer.',
      'Compreender o problema, elaborar um plano, executar o plano e fazer o retrospecto (verificação/análise da solução).',
      'Copiar o enunciado, perguntar a resposta, apagar e repetir.',
      'Classificar o teorema, provar por absurdo, memorizar e aplicar.'
    ],
    correct: 1,
    explanation: 'As 4 etapas de Polya ("A Arte de Resolver Problemas") são: 1) Compreender o problema; 2) Traçar um plano; 3) Executar o plano; 4) Examinar/verificar a solução obtida (retrospecto).'
  },
  {
    id: 'q-mat-25',
    discipline: 'Matemática',
    subject: 'Educação Matemática e BNCC',
    stem: 'Em uma avaliação formativa em Matemática, o erro cometido pelo estudante na resolução de um problema deve ser encarado pelo professor como:',
    options: [
      'Prova definitiva de incapacidade intelectual do aluno.',
      'Indicador diagnóstico valioso das hipóteses e raciocínios do aluno, servindo como ponto de partida construtivo para intervenção pedagógica.',
      'Motivo para aplicar apenas exercícios repetitivos de cópia.',
      'Falha a ser ocultada da turma sem discussão conceitual.'
    ],
    correct: 1,
    explanation: 'Na Educação Matemática contemporânea, o erro é construtivo e diagnóstico: revela o caminho lógico trilhado pelo estudante e orienta a mediação docente.'
  },

  // ===================== BIOLOGIA (25) =====================
  {
    id: 'q-bio-01',
    discipline: 'Biologia',
    subject: 'Citologia e Bioquímica',
    stem: 'Qual organela citoplasmática é responsável pela respiração celular aeróbia (produção principal de ATP) e possui DNA próprio e dupla membrana, corroborando a Teoria Endossimbiótica?',
    options: ['Complexo de Golgi', 'Lisossomo', 'Mitocôndria', 'Ribossomo'],
    correct: 2,
    explanation: 'Mitocôndrias (e cloroplastos nas células vegetais) possuem dupla membrana, DNA circular próprio e ribossomos 70S, sustentando a Teoria Endossimbiótica (Lynn Margulis).'
  },
  {
    id: 'q-bio-02',
    discipline: 'Biologia',
    subject: 'Citologia e Bioquímica',
    stem: 'Uma célula animal colocada em um meio fortemente HIPERTÔNICO (mais concentrado em soluto que seu interior) tende a:',
    options: [
      'Ganhar água por osmose e sofrer lise (romper-se).',
      'Perder água por osmose e murchar (crenação).',
      'Permanecer exatamente com o mesmo volume.',
      'Realizar fotossíntese imediatamente.'
    ],
    correct: 1,
    explanation: 'Na osmose, o solvente (água) desloca-se do meio menos concentrado (hipotônico) para o mais concentrado (hipertônico). Assim, a célula perde água e murcha.'
  },
  {
    id: 'q-bio-03',
    discipline: 'Biologia',
    subject: 'Citologia e Bioquímica',
    stem: 'A principal diferença estrutural entre uma célula PROCARIONTE (como bactérias) e uma célula EUCARIONTE (animais, plantas, fungos e protozoários) é que a procarionte:',
    options: [
      'Não possui material genético (DNA) nem ribossomos.',
      'Não possui carioteca (membrana nuclear delimitando o núcleo) nem organelas membranosas.',
      'Não possui membrana plasmática.',
      'Apresenta sempre cloroplastos e mitocôndrias.'
    ],
    correct: 1,
    explanation: 'Células procariontes possuem DNA (no nucleoide), membrana plasmática, citoplasma e ribossomos, mas NÃO têm envoltório nuclear (carioteca) nem organelas membranosas.'
  },
  {
    id: 'q-bio-04',
    discipline: 'Biologia',
    subject: 'Citologia e Bioquímica',
    stem: 'Sobre os processos de divisão celular, assinale a alternativa que distingue CORRETAMENTE a mitose da meiose.',
    options: [
      'A mitose origina 4 células haploides geneticamente diferentes; a meiose origina 2 células diploides idênticas.',
      'A mitose é equacional (origina 2 células geneticamente idênticas à célula-mãe, para crescimento e regeneração); a meiose é reducional (origina 4 células haploides com variabilidade genética, via crossing-over e segregação independente).',
      'Ambas ocorrem exclusivamente na produção de gametas.',
      'O crossing-over (permutação) ocorre na metáfase da mitose.'
    ],
    correct: 1,
    explanation: 'Mitose: 1 célula 2n → 2 células 2n idênticas. Meiose: 1 célula 2n → 4 células n geneticamente variadas (crossing-over na prófase I + segregação independente).'
  },
  {
    id: 'q-bio-05',
    discipline: 'Biologia',
    subject: 'Citologia e Bioquímica',
    stem: 'No dogma central da Biologia Molecular, o processo de síntese de uma molécula de RNA mensageiro a partir de um molde de DNA denomina-se:',
    options: ['Replicação', 'Transcrição', 'Tradução', 'Mutação silenciosa'],
    correct: 1,
    explanation: 'DNA → DNA = Replicação (duplicação); DNA → RNA = Transcrição; RNA → Proteína (nos ribossomos) = Tradução.'
  },
  {
    id: 'q-bio-06',
    discipline: 'Biologia',
    subject: 'Seres Vivos, Microbiologia e Saúde',
    stem: 'Dengue, Zika, Chikungunya e Febre Amarela urbana são arboviroses de grande relevância em saúde pública em Fortaleza. Todas têm em comum o fato de serem:',
    options: [
      'Causadas por bactérias e transmitidas por água contaminada.',
      'Causadas por vírus e transmitidas pela fêmea do mosquito Aedes aegypti.',
      'Causadas por protozoários e transmitidas pelo barbeiro.',
      'Tratadas eficazmente com antibióticos comuns.'
    ],
    correct: 1,
    explanation: 'São viroses (arboviroses) transmitidas pelo mosquito Aedes aegypti. Antibióticos atuam sobre bactérias, não sobre vírus; a prevenção central é o controle do vetor (água parada).'
  },
  {
    id: 'q-bio-07',
    discipline: 'Biologia',
    subject: 'Seres Vivos, Microbiologia e Saúde',
    stem: 'Sobre a diferença imunológica entre VACINA e SORO terapêutico, é CORRETO afirmar que:',
    options: [
      'A vacina contém antígenos atenuados/inativados e estimula imunização ATIVA (memória imunológica preventiva); o soro contém anticorpos prontos para imunização PASSIVA (ação curativa imediata).',
      'O soro gera memória imunológica permanente, enquanto a vacina só age após picada de cobra.',
      'Ambos contêm exclusivamente anticorpos prontos.',
      'A vacina é utilizada apenas em emergências de envenenamento agudo.'
    ],
    correct: 0,
    explanation: 'Vacina = prevenção (antígenos → organismo produz anticorpos e células de memória = imunidade ativa). Soro = tratamento rápido (anticorpos prontos = imunidade passiva temporária).'
  },
  {
    id: 'q-bio-08',
    discipline: 'Biologia',
    subject: 'Botânica e Zoologia',
    stem: 'Na evolução das plantas, qual grupo vegetal apresenta flores e frutos verdadeiros protegendo as sementes, constituindo o grupo de maior diversidade atual?',
    options: ['Briófitas', 'Pteridófitas', 'Gimnospermas', 'Angiospermas'],
    correct: 3,
    explanation: 'Novidades evolutivas: Briófitas (avasculares); Pteridófitas (vasos condutores); Gimnospermas (sementes e tubo polínico); Angiospermas (flores e frutos).'
  },
  {
    id: 'q-bio-09',
    discipline: 'Biologia',
    subject: 'Botânica e Zoologia',
    stem: 'A esquistossomose ("barriga d’água"), causada pelo platelminto Schistosoma mansoni, tem como hospedeiro intermediário e forma principal de infecção humana, respectivamente:',
    options: [
      'O porco; ingestão de carne mal cozida.',
      'Caramujo de água doce (gênero Biomphalaria); penetração ativa das cercárias pela pele em águas contaminadas.',
      'Mosquito Anopheles; picada noturna.',
      'Cão doméstico; arranhadura.'
    ],
    correct: 1,
    explanation: 'No ciclo do Schistosoma mansoni, o hospedeiro intermediário é o caramujo Biomphalaria, que libera cercárias na água doce, penetrando ativamente na pele humana.'
  },
  {
    id: 'q-bio-10',
    discipline: 'Biologia',
    subject: 'Fisiologia Humana',
    stem: 'Na digestão humana, a enzima amilase salivar (ptialina), a pepsina (estômago) e a bile (produzida no fígado e armazenada na vesícula biliar) atuam, respectivamente, sobre:',
    options: [
      'Proteínas, lipídios e carboidratos.',
      'Amido (carboidratos), proteínas e emulsificação de lipídios (sem enzimas digestivas).',
      'Lipídios, amido e ácidos nucleicos.',
      'Celulose, sais minerais e água.'
    ],
    correct: 1,
    explanation: 'Ptialina inicia a digestão do amido na boca (pH ~7); pepsina digere proteínas no estômago (pH ácido ~2); bile NÃO contém enzimas, mas seus sais biliares emulsificam gorduras no duodeno.'
  },
  {
    id: 'q-bio-11',
    discipline: 'Biologia',
    subject: 'Fisiologia Humana',
    stem: 'O processo de trocas gasosas (entrada de O₂ no sangue e saída de CO₂ para o ar) que ocorre por difusão simples nos alvéolos pulmonares denomina-se:',
    options: ['Hemólise', 'Hematose', 'Peristaltismo', 'Filtração glomerular'],
    correct: 1,
    explanation: 'Hematose é a troca gasosa entre o ar alveolar e o sangue dos capilares pulmonares por difusão simples.'
  },
  {
    id: 'q-bio-12',
    discipline: 'Biologia',
    subject: 'Fisiologia Humana',
    stem: 'Os hormônios INSULINA e GLUCAGON, produzidos pelo pâncreas, regulam a glicemia (taxa de glicose no sangue) de forma antagônica: a insulina promove:',
    options: [
      'A redução da glicemia, facilitando a entrada de glicose nas células e a síntese de glicogênio no fígado.',
      'O aumento imediato da glicemia pela quebra de glicogênio.',
      'A contração uterina no momento do parto.',
      'A reabsorção de água exclusivamente nos túbulos renais.'
    ],
    correct: 0,
    explanation: 'A insulina é hipoglicemiante (reduz glicose no sangue após refeições); o glucagon é hiperglicemiante (quebra glicogênio hepático em períodos de jejum).'
  },
  {
    id: 'q-bio-13',
    discipline: 'Biologia',
    subject: 'Fisiologia Humana',
    stem: 'Qual estrutura microscópica constitui a unidade morfofuncional dos rins, responsável pela filtração do sangue, reabsorção de substâncias úteis e formação da urina?',
    options: ['Alvéolo', 'Neurônio', 'Néfron', 'Sarcômero'],
    correct: 2,
    explanation: 'Os néfrons são as unidades funcionais dos rins (glomérulo, cápsula de Bowman, túbulos e ducto coletor).'
  },
  {
    id: 'q-bio-14',
    discipline: 'Biologia',
    subject: 'Genética e Biotecnologia',
    stem: 'Cruzando-se dois indivíduos heterozigotos (Aa × Aa) para uma característica com dominância completa (1ª Lei de Mendel), qual é a probabilidade de nascer um descendente com fenótipo RECESSIVO (aa)?',
    options: ['0%', '25% (1/4)', '50% (1/2)', '75% (3/4)'],
    correct: 1,
    explanation: 'Aa × Aa produz proporção genotípica 1 AA : 2 Aa : 1 aa. Logo, a probabilidade de aa (recessivo) é 1/4 = 25%.'
  },
  {
    id: 'q-bio-15',
    discipline: 'Biologia',
    subject: 'Genética e Biotecnologia',
    stem: 'Um casal formado por um homem de sangue tipo A heterozigoto (Iᴬi) e uma mulher de sangue tipo B heterozigota (Iᴮi) pode ter filhos com quais grupos sanguíneos do sistema ABO?',
    options: [
      'Apenas tipos A e B.',
      'Apenas tipo AB.',
      'Todos os quatro tipos: A, B, AB e O.',
      'Apenas tipos AB e O.'
    ],
    correct: 2,
    explanation: 'Cruzamento Iᴬi × Iᴮi gera os genótipos IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B) e ii (O) — 25% de chance para cada um dos 4 fenótipos.'
  },
  {
    id: 'q-bio-16',
    discipline: 'Biologia',
    subject: 'Genética e Biotecnologia',
    stem: 'O daltonismo e a hemofilia são exemplos clássicos de herança recessiva ligada ao cromossomo X. Por essa razão, na população humana, essas condições manifestam-se:',
    options: [
      'Com maior frequência em homens (XY), pois basta herdar um único alelo recessivo no cromossomo X materno.',
      'Exclusivamente em mulheres (XX).',
      'Apenas por transmissão direta de pai para filho homem.',
      'Independentemente dos cromossomos sexuais.'
    ],
    correct: 0,
    explanation: 'Homens são hemizigotos (XY): um único alelo recessivo Xᵈ já expressa a característica, enquanto mulheres (XX) precisam de dois alelos (XᵈXᵈ).'
  },
  {
    id: 'q-bio-17',
    discipline: 'Biologia',
    subject: 'Genética e Biotecnologia',
    stem: 'Na Biotecnologia, um organismo que recebeu em seu genoma um ou mais genes provenientes de outra espécie por meio da técnica do DNA recombinante denomina-se:',
    options: ['Clone natural', 'Organismo transgênico', 'Híbrido estéril natural', 'Fóssil vivo'],
    correct: 1,
    explanation: 'Transgênico é um Organismo Geneticamente Modificado (OGM) que recebeu gene(s) exógeno(s) de outra espécie (ex.: bactérias produzindo insulina humana).'
  },
  {
    id: 'q-bio-18',
    discipline: 'Biologia',
    subject: 'Evolução Biológica',
    stem: 'No Neodarwinismo (Teoria Sintética da Evolução), a explicação moderna para a evolução das espécies integra a seleção natural de Darwin aos conhecimentos da Genética, apontando como fontes primárias de variabilidade genética:',
    options: [
      'A lei do uso e desuso e a herança dos caracteres adquiridos (Lamarck).',
      'As mutações gênicas/cromossômicas e a recombinação gênica (meiose e fecundação).',
      'A vontade consciente do organismo de se adaptar ao ambiente.',
      'A geração espontânea de espécies novas a partir de matéria bruta.'
    ],
    correct: 1,
    explanation: 'O Neodarwinismo combina seleção natural + deriva genética + genética populacional, explicando a variabilidade por mutações (aleatórias) e recombinação gênica.'
  },
  {
    id: 'q-bio-19',
    discipline: 'Biologia',
    subject: 'Ecologia e Biomas Brasileiros',
    stem: 'Sobre o fluxo de energia e o ciclo da matéria nos ecossistemas, assinale a alternativa CORRETA.',
    options: [
      'A energia é cíclica e infinitamente reaproveitada, enquanto a matéria tem fluxo unidirecional.',
      'O fluxo de energia é UNIDIRECIONAL e decrescente ao longo dos níveis tróficos (com perdas de calor), enquanto a matéria é CÍCLICA graças à ação dos decompositores.',
      'Os consumidores terciários concentram sempre mais energia que os produtores.',
      'Os decompositores não participam dos ciclos biogeoquímicos.'
    ],
    correct: 1,
    explanation: 'Regra fundamental da Ecologia: energia flui em sentido único (diminui a cada nível trófico); matéria (C, N, P, água) circula continuamente pela reciclagem dos decompositores.'
  },
  {
    id: 'q-bio-20',
    discipline: 'Biologia',
    subject: 'Ecologia e Biomas Brasileiros',
    stem: 'No ciclo do nitrogênio, a conversão do gás nitrogênio atmosférico (N₂) em amônia (NH₃), tornando-o assimilável pelos seres vivos, é realizada essencialmente por:',
    options: [
      'Animais herbívoros durante a respiração.',
      'Bactérias fixadoras de nitrogênio (como Rhizobium associadas em mutualismo às raízes de leguminosas) e cianobactérias.',
      'Fungos parasitas de folhas.',
      'Exclusivamente pela fotossíntese das plantas.'
    ],
    correct: 1,
    explanation: 'Plantas e animais não conseguem utilizar N₂ diretamente; bactérias fixadoras (como Rhizobium em raízes de leguminosas) fixam N₂ em compostos nitrogenados assimiláveis.'
  },
  {
    id: 'q-bio-21',
    discipline: 'Biologia',
    subject: 'Ecologia e Biomas Brasileiros',
    stem: 'A relação ecológica interespecífica HARMÔNICA e obrigatória em que ambas as espécies se beneficiam — como líquens (fungos + algas/cianobactérias) ou bactérias Rhizobium + leguminosas — denomina-se:',
    options: ['Comensalismo', 'Mutualismo', 'Parasitismo', 'Amensalismo'],
    correct: 1,
    explanation: 'Mutualismo (+/+) é relação interespecífica harmônica em que ambas as espécies se beneficiam de forma interdependente.'
  },
  {
    id: 'q-bio-22',
    discipline: 'Biologia',
    subject: 'Ecologia e Biomas Brasileiros',
    stem: 'Único bioma exclusivamente brasileiro e predominante no Estado do Ceará, a CAATINGA apresenta adaptações vegetais típicas ao clima semiárido, tais como:',
    options: [
      'Folhas largas e permanentes para maximizar a perda de água o ano inteiro.',
      'Plantas xerófitas com folhas modificadas em espinhos, caules suculentos armazenadores de água (cactáceas), raízes profundas e perda de folhas na estação seca (caducifólias).',
      'Presença exclusiva de coníferas adaptadas à neve.',
      'Solos permanentemente congelados (permafrost).'
    ],
    correct: 1,
    explanation: 'A Caatinga (exclusivamente brasileira e riquíssima em espécies endêmicas) exibe adaptações xeromórficas para economia de água no período seco.'
  },
  {
    id: 'q-bio-23',
    discipline: 'Biologia',
    subject: 'Ecologia e Biomas Brasileiros',
    stem: 'O despejo excessivo de esgoto doméstico e fertilizantes ricos em nitrogênio e fósforo em lagoas e açudes provoca proliferação intensa de algas, consumo de oxigênio por decompositores aeróbios e mortandade de peixes. Esse impacto ambiental é chamado de:',
    options: ['Inversão térmica', 'Eutrofização artificial', 'Ilha de calor', 'Reflorestamento'],
    correct: 1,
    explanation: 'A eutrofização artificial decorre do excesso de nutrientes (N e P) na água → floração de algas → bloqueio da luz → decomposição aeróbia intensa → queda drástica de O₂ dissolvido.'
  },
  {
    id: 'q-bio-24',
    discipline: 'Biologia',
    subject: 'Ensino de Ciências/Biologia e BNCC',
    stem: 'Na BNCC do Ensino Fundamental, o componente curricular Ciências da Natureza estrutura-se em TRÊS unidades temáticas:',
    options: [
      'Botânica, Zoologia e Anatomia.',
      'Matéria e Energia; Vida e Evolução; e Terra e Universo.',
      'Física Clássica, Química Orgânica e Genética Molecular.',
      'Saúde, Higiene e Meio Ambiente.'
    ],
    correct: 1,
    explanation: 'A BNCC organiza Ciências no Ensino Fundamental exatamente em 3 unidades temáticas: Matéria e Energia; Vida e Evolução; e Terra e Universo.'
  },
  {
    id: 'q-bio-25',
    discipline: 'Biologia',
    subject: 'Ensino de Ciências/Biologia e BNCC',
    stem: 'De acordo com a Política Nacional de Educação Ambiental (Lei nº 9.795/1999), a Educação Ambiental na Educação Básica deve ser desenvolvida:',
    options: [
      'Como uma disciplina isolada obrigatória apenas no 9º ano.',
      'Como prática educativa integrada, contínua, permanente e transversal em todos os níveis e modalidades do ensino formal, não devendo ser implantada como disciplina específica no currículo.',
      'Apenas em datas comemorativas como o Dia da Árvore.',
      'Exclusivamente em escolas localizadas em áreas rurais.'
    ],
    correct: 1,
    explanation: 'O art. 10 da Lei nº 9.795/1999 determina que a Educação Ambiental será desenvolvida de forma integrada, contínua e permanente em todos os níveis, NÃO devendo ser implantada como disciplina específica no ensino básico.'
  }
];
