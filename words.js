'use strict';
/* =====================================================================
   Vocabulaire anglais : 120 niveaux d’une cinquantaine de mots (6259 mots).
   Format d’une ligne : « anglais|français ».
   Plusieurs traductions acceptées : séparées par « / ».
   Une précision entre parenthèses est affichée mais pas exigée.
   ===================================================================== */
const VOCAB_LEVELS = [
{ name: 'Les bases', words: `
man|l'homme
woman|la femme
child|l'enfant
boy|le garçon
girl|la fille
father|le père
mother|la mère
brother|le frère
sister|la sœur
husband|le mari
wife|la femme/l'épouse
son|le fils
daughter|la fille
baby|le bébé
grandfather|le grand-père
grandmother|la grand-mère
uncle|l'oncle
aunt|la tante
friend|l'ami/l'amie
family|la famille
house|la maison
door|la porte
window|la fenêtre
table|la table
chair|la chaise
bed|le lit
book|le livre
car|la voiture
water|l'eau
bread|le pain
dog|le chien
cat|le chat
day|le jour/la journée
night|la nuit
year|l'an/l'année
week|la semaine
time|le temps
name|le nom
city|la ville
country|le pays
street|la rue
school|l'école
money|l'argent
phone|le téléphone
food|la nourriture
hand|la main
head|la tête
eye|l'œil
sun|le soleil
tree|l'arbre
shop|le magasin/la boutique
job|le travail/l'emploi
world|le monde
life|la vie
word|le mot
` },
{ name: 'Verbes essentiels', words: `
to be|être
to have|avoir
to do|faire
to go|aller
to come|venir
to see|voir
to know|savoir/connaître
to want|vouloir
to say|dire
to make|fabriquer/faire
to take|prendre
to give|donner
to eat|manger
to drink|boire
to sleep|dormir
to speak|parler
to read|lire
to write|écrire
to listen|écouter
to look|regarder
to walk|marcher
to run|courir
to work|travailler
to play|jouer
to live|vivre/habiter
to love|aimer
to like|aimer bien
to find|trouver
to think|penser
to open|ouvrir
to close|fermer
to buy|acheter
to sell|vendre
to wait|attendre
to help|aider
to understand|comprendre
to learn|apprendre
to begin/to start|commencer
to finish|finir/terminer
to leave|partir/quitter
to arrive|arriver
to put|mettre
to sit|s'asseoir
to stand|se tenir debout
to call|appeler
to ask|demander
to answer|répondre
to pay|payer
to bring|apporter
to carry|porter
` },
{ name: 'Adjectifs courants', words: `
big|grand/gros
small|petit
good|bon
bad|mauvais
new|nouveau/neuf
old|vieux/ancien
young|jeune
wide|large
short|court
high|haut
low|bas
hot|chaud
cold|froid
easy|facile
difficult|difficile
happy|heureux/content
sad|triste
beautiful|beau/belle
ugly|laid/moche
fast|rapide
slow|lent
strong|fort
weak|faible
heavy|lourd
light|léger
full|plein
empty|vide
clean|propre
dirty|sale
rich|riche
poor|pauvre
cheap|bon marché/pas cher
expensive|cher
right|juste/correct
wrong|faux
true|vrai
open|ouvert
closed|fermé
free|libre/gratuit
busy|occupé
tired|fatigué
hungry|affamé/qui a faim
thirsty|assoiffé/qui a soif
ready|prêt
sure|sûr
quiet|calme/silencieux
different|différent
same|même/pareil
early|tôt/en avance
late|tard/en retard
` },
{ name: 'Nourriture & boissons', words: `
apple|la pomme
pear|la poire
banana|la banane
grape|le raisin
strawberry|la fraise
lemon|le citron
vegetable|le légume
potato|la pomme de terre
tomato|la tomate
carrot|la carotte
onion|l'oignon
garlic|l'ail
lettuce|la laitue/la salade
rice|le riz
pasta|les pâtes
meat|la viande
chicken|le poulet
beef|le bœuf
pork|le porc
fish|le poisson
egg|l'œuf
cheese|le fromage
butter|le beurre
milk|le lait
sugar|le sucre
salt|le sel
pepper|le poivre
oil|l'huile
flour|la farine
cake|le gâteau
cookie/biscuit|le biscuit/le cookie
honey|le miel
juice|le jus
coffee|le café
tea|le thé
beer|la bière
wine|le vin
breakfast|le petit-déjeuner
lunch|le déjeuner
dinner|le dîner
meal|le repas
soup|la soupe
plate|l'assiette
glass|le verre
cup|la tasse
knife|le couteau
fork|la fourchette
spoon|la cuillère
bottle|la bouteille
bowl|le bol
` },
{ name: 'Corps & santé', words: `
body|le corps
face|le visage
hair|les cheveux
nose|le nez
mouth|la bouche
ear|l'oreille
tooth|la dent
tongue|la langue
neck|le cou
shoulder|l'épaule
arm|le bras
elbow|le coude
wrist|le poignet
finger|le doigt
chest|la poitrine
back|le dos
stomach|le ventre/l'estomac
hip|la hanche
leg|la jambe
knee|le genou
ankle|la cheville
foot|le pied
toe|l'orteil
skin|la peau
bone|l'os
blood|le sang
heart|le cœur
brain|le cerveau
lung|le poumon
health|la santé
doctor|le médecin/le docteur
nurse|l'infirmier/l'infirmière
hospital|l'hôpital
medicine|le médicament
pain|la douleur
fever|la fièvre
flu|la grippe
cough|la toux
injury|la blessure
sick/ill|malade
healthy|en bonne santé/sain
to hurt|faire mal
to breathe|respirer
to heal|guérir
headache|le mal de tête
sleep|le sommeil
weight|le poids
height|la taille
lip|la lèvre
thumb|le pouce
` },
{ name: 'Le temps & le calendrier', words: `
Monday|lundi
Tuesday|mardi
Wednesday|mercredi
Thursday|jeudi
Friday|vendredi
Saturday|samedi
Sunday|dimanche
January|janvier
February|février
March|mars
April|avril
May|mai
June|juin
July|juillet
August|août
September|septembre
October|octobre
November|novembre
December|décembre
today|aujourd'hui
tomorrow|demain
yesterday|hier
now|maintenant
morning|le matin
evening|le soir/la soirée
afternoon|l'après-midi
noon|midi
midnight|minuit
hour|l'heure
clock|l'horloge
watch|la montre
month|le mois
season|la saison
spring|le printemps
summer|l'été
autumn/fall|l'automne
winter|l'hiver
always|toujours
never|jamais
often|souvent
sometimes|parfois/quelquefois
soon|bientôt
already|déjà
still|encore/toujours
again|encore/de nouveau
before|avant
after|après
during|pendant
until|jusqu'à
since|depuis
birthday|l'anniversaire
holiday|les vacances/le jour férié
` },
{ name: 'En ville', words: `
town|la ville/la petite ville
neighbourhood/neighborhood|le quartier
building|le bâtiment/l'immeuble
church|l'église
bridge|le pont
road|la route
square|la place
park|le parc
station|la gare
airport|l'aéroport
subway/underground|le métro
bike/bicycle|le vélo
plane|l'avion
boat|le bateau
truck/lorry|le camion
ticket|le billet/le ticket
map|la carte/le plan
corner|le coin
traffic lights|les feux/le feu rouge
crossroads|le carrefour
pavement/sidewalk|le trottoir
car park/parking lot|le parking
bank|la banque
post office|la poste
library|la bibliothèque
museum|le musée
cinema/movie theater|le cinéma
bakery|la boulangerie
butcher's|la boucherie
pharmacy/chemist's|la pharmacie
market|le marché
supermarket|le supermarché
police station|le commissariat
town hall|la mairie
bus stop|l'arrêt de bus
driver|le conducteur/le chauffeur
passenger|le passager
to drive|conduire
to turn|tourner
left|à gauche/gauche
on the right|à droite
straight ahead|tout droit
near|près/proche
far|loin
next to|à côté de
opposite|en face de
behind|derrière
in front of|devant
between|entre
to cross|traverser
` },
{ name: 'Vêtements & couleurs', words: `
clothes|les vêtements
shirt|la chemise
trousers/pants|le pantalon
dress|la robe
skirt|la jupe
jacket|la veste
coat|le manteau
sweater/jumper|le pull
shoe|la chaussure
boot|la botte
sock|la chaussette
hat|le chapeau
cap|la casquette
scarf|l'écharpe
glove|le gant
belt|la ceinture
tie|la cravate
pocket|la poche
button|le bouton
size|la taille
underwear|les sous-vêtements
pyjamas/pajamas|le pyjama
swimsuit|le maillot de bain
sneakers/trainers|les baskets
wallet|le portefeuille
umbrella|le parapluie
glasses|les lunettes
ring|la bague
necklace|le collier
colour/color|la couleur
red|rouge
blue|bleu
green|vert
yellow|jaune
black|noir
white|blanc
grey/gray|gris
brown|marron/brun
pink|rose
purple|violet
dark|foncé/sombre
pale|pâle/clair
to wear|porter
to put on|mettre/enfiler
to take off|enlever
fashion|la mode
silk|la soie
cotton|le coton
wool|la laine
leather|le cuir
` },
{ name: 'École & études', words: `
teacher|le professeur/l'enseignant
student|l'étudiant
pupil|l'élève
class|la classe/le cours
lesson|la leçon
homework|les devoirs
exam|l'examen
test|le contrôle/le test
mark/grade|la note
pen|le stylo
pencil|le crayon
paper|le papier
notebook|le cahier
desk|le bureau
board|le tableau
ruler|la règle
rubber/eraser|la gomme
schoolbag|le cartable
university|l'université
degree|le diplôme
subject|la matière/le sujet
maths/math|les maths
history|l'histoire
geography|la géographie
science|les sciences
English|l'anglais
French|le français
language|la langue
knowledge|la connaissance/le savoir
mistake|l'erreur/la faute
example|l'exemple
answer|la réponse
exercise|l'exercice
break|la pause/la récréation
to study|étudier
to teach|enseigner
to explain|expliquer
to repeat|répéter
to remember|se souvenir/se rappeler
to forget|oublier
to count|compter
to spell|épeler
to fail|échouer/rater
to pass (an exam)|réussir
to revise|réviser
dictionary|le dictionnaire
sentence|la phrase
meaning|le sens/la signification
term|le trimestre
timetable/schedule|l'emploi du temps
` },
{ name: 'La maison', words: `
room|la pièce/la chambre
bedroom|la chambre
kitchen|la cuisine
bathroom|la salle de bain
living room|le salon
dining room|la salle à manger
garden|le jardin
floor|le sol/l'étage
ceiling|le plafond
wall|le mur
roof|le toit
stairs|l'escalier
flat/apartment|l'appartement
lift/elevator|l'ascenseur
sofa/couch|le canapé
armchair|le fauteuil
shelf|l'étagère
cupboard|le placard
wardrobe|l'armoire
drawer|le tiroir
mirror|le miroir
lamp|la lampe
carpet/rug|le tapis
curtain|le rideau
pillow|l'oreiller
blanket|la couverture
sheet|le drap
towel|la serviette
soap|le savon
shower|la douche
bath|le bain/la baignoire
sink|l'évier/le lavabo
toilet|les toilettes
fridge|le frigo/le réfrigérateur
oven|le four
cooker/stove|la cuisinière
washing machine|la machine à laver
dishwasher|le lave-vaisselle
bin|la poubelle
light bulb|l'ampoule
plug|la prise
heating|le chauffage
neighbour/neighbor|le voisin
rent|le loyer
key|la clé
bag|le sac
doorbell|la sonnette
to clean|nettoyer
to wash|laver
to cook|cuisiner/faire la cuisine
to tidy|ranger
to move (house)|déménager
` },
{ name: 'Verbes du quotidien', words: `
to stay|rester
to try|essayer
to get up|se lever
to wake up|se réveiller
to go to bed|se coucher
to have a shower|se doucher/prendre une douche
to get dressed|s'habiller
to brush|brosser/se brosser
to shave|se raser
to hurry|se dépêcher
to rest|se reposer
to relax|se détendre
to travel|voyager
to visit|visiter/rendre visite
to meet|rencontrer/retrouver
to send|envoyer
to receive|recevoir
to show|montrer
to tell|raconter/dire
to hear|entendre
to feel|ressentir/se sentir
to touch|toucher
to smell|sentir
to taste|goûter
to hold|tenir
to keep|garder
to lose|perdre
to win|gagner
to change|changer
to choose|choisir
to decide|décider
to need|avoir besoin de
to use|utiliser
to fill|remplir
to break|casser
to fix/to repair|réparer
to build|construire
to draw|dessiner
to sing|chanter
to swim|nager
to jump|sauter
to throw|lancer/jeter
to catch|attraper
to push|pousser
to pull|tirer
to fall|tomber
to climb|grimper/escalader
to laugh|rire
to cry|pleurer
to smile|sourire
` },
{ name: 'Sport & salle de sport', words: `
gym|la salle de sport
workout|l'entraînement/la séance
training|l'entraînement/la formation
coach|l'entraîneur/le coach
team|l'équipe
match/game|le match
player|le joueur
ball|le ballon/la balle
goal|le but
referee|l'arbitre
race|la course
runner|le coureur
field/pitch|le terrain
dumbbell|l'haltère
barbell|la barre
bench|le banc
set|la série
rep/repetition|la répétition
warm-up|l'échauffement
stretching|les étirements
strength|la force
stamina|l'endurance
speed|la vitesse
sweat|la sueur/la transpiration
rest day|le jour de repos
muscle|le muscle
abs|les abdos/les abdominaux
push-up/press-up|la pompe
pull-up|la traction
lunge|la fente
plank|la planche/le gainage
deadlift|le soulevé de terre
treadmill|le tapis de course
locker room/changing room|le vestiaire
skipping rope/jump rope|la corde à sauter
whistle|le sifflet
medal|la médaille
winner|le gagnant/le vainqueur
loser|le perdant
to train|s'entraîner
to lift|soulever
to stretch|s'étirer
to warm up|s'échauffer
to score|marquer
to kick|donner un coup de pied
to beat|battre
to improve|améliorer/progresser
fit|en forme
sore|courbaturé/douloureux
progress|le progrès/la progression
` },
{ name: 'Nature & météo', words: `
weather|la météo/le temps
rain|la pluie
snow|la neige
wind|le vent
cloud|le nuage
sky|le ciel
storm|la tempête/l'orage
thunder|le tonnerre
lightning|l'éclair
fog|le brouillard
ice|la glace
heat|la chaleur
sea|la mer
wave|la vague
beach|la plage
sand|le sable
river|la rivière/le fleuve
lake|le lac
mountain|la montagne
hill|la colline
valley|la vallée
forest|la forêt
wood|le bois
meadow|le pré/la prairie
flower|la fleur
grass|l'herbe
leaf|la feuille
branch|la branche
root|la racine
stone|la pierre
rock|le rocher
earth|la terre
moon|la lune
star|l'étoile
island|l'île
coast|la côte
cave|la grotte
desert|le désert
rainbow|l'arc-en-ciel
sunset|le coucher de soleil
sunny|ensoleillé
cloudy|nuageux
windy|venteux/il y a du vent
rainy|pluvieux
wet|mouillé
dry|sec
to rain|pleuvoir
to snow|neiger
to shine|briller
landscape|le paysage
` },
{ name: 'Animaux', words: `
horse|le cheval
cow|la vache
pig|le cochon
sheep|le mouton
goat|la chèvre
hen|la poule
duck|le canard
rabbit|le lapin
mouse|la souris
squirrel|l'écureuil
bird|l'oiseau
snake|le serpent
frog|la grenouille
turtle/tortoise|la tortue
bee|l'abeille
fly|la mouche
spider|l'araignée
ant|la fourmi
butterfly|le papillon
mosquito|le moustique
wolf|le loup
fox|le renard
bear|l'ours
deer|le cerf
monkey|le singe
whale|la baleine
shark|le requin
dolphin|le dauphin
owl|le hibou/la chouette
eagle|l'aigle
crow|le corbeau
seagull|la mouette
snail|l'escargot
worm|le ver
bat|la chauve-souris
puppy|le chiot
kitten|le chaton
tail|la queue
wing|l'aile
feather|la plume
fur|la fourrure/le pelage
claw|la griffe
beak|le bec
nest|le nid
farm|la ferme
pet|l'animal de compagnie
donkey|l'âne
to bark|aboyer
to bite|mordre
to feed|nourrir
` },
{ name: 'Émotions & caractère', words: `
feeling|le sentiment
love|l'amour
hate|la haine
fear|la peur
anger|la colère
joy|la joie
sadness|la tristesse
shame|la honte
pride|la fierté
hope|l'espoir
worry|l'inquiétude/le souci
angry|en colère/fâché
afraid/scared|effrayé/qui a peur
proud|fier
ashamed|honteux
worried|inquiet
anxious|anxieux/angoissé
relaxed|détendu
excited|excité/enthousiaste
bored|qui s'ennuie/ennuyé
boring|ennuyeux
funny|drôle/marrant
kind|gentil
nice|sympa/agréable
polite|poli
rude|impoli/grossier
shy|timide
brave|courageux
lazy|paresseux/fainéant
honest|honnête
selfish|égoïste
generous|généreux
jealous|jaloux
stubborn|têtu/obstiné
clever/smart|intelligent/malin
stupid|bête/stupide
crazy|fou
lonely|seul/solitaire
surprised|surpris
disappointed|déçu
grateful|reconnaissant
confident|sûr de soi/confiant
embarrassed|gêné/embarrassé
mood|l'humeur
tears|les larmes
to hate|détester
to fear|craindre/avoir peur de
to hope|espérer
to worry|s'inquiéter
to enjoy|apprécier/aimer
` },
{ name: 'Voyage', words: `
trip/journey|le voyage/le trajet
luggage/baggage|les bagages
suitcase|la valise
passport|le passeport
border|la frontière
flight|le vol
boarding pass|la carte d'embarquement
departure|le départ
arrival|l'arrivée
delay|le retard
customs|la douane
abroad|à l'étranger
foreigner|l'étranger
booking/reservation|la réservation
campsite|le camping
tent|la tente
hostel|l'auberge de jeunesse
guest|l'invité/le client
receipt|le reçu/le ticket de caisse
postcard|la carte postale
backpack|le sac à dos
sunscreen|la crème solaire
sunglasses|les lunettes de soleil
seat|la place/le siège
platform|le quai
connection|la correspondance
return ticket/round trip|l'aller-retour
one-way ticket|l'aller simple
cruise|la croisière
harbour/harbor|le port
car hire/car rental|la location de voiture
ferry|le ferry/le bac
to book|réserver
to pack|faire sa valise
to land|atterrir
to board|embarquer/monter à bord
to miss (the train)|rater/manquer
to get lost|se perdre
to rent|louer
to check in|enregistrer/faire l'enregistrement
to explore|explorer
lost|perdu
crowded|bondé/plein de monde
on time|à l'heure
safe|en sécurité/sûr
dangerous|dangereux
sightseeing|le tourisme/les visites
view|la vue
travel agency|l'agence de voyage
jet lag|le décalage horaire
` },
{ name: 'Achats & argent', words: `
price|le prix
cost|le coût
bill|la facture/l'addition
change|la monnaie
coin|la pièce
banknote|le billet
cash|les espèces/le liquide
credit card|la carte bancaire/la carte de crédit
customer|le client
seller|le vendeur
cashier|le caissier/la caissière
checkout|la caisse
discount|la réduction/la remise
sale|les soldes/la vente
offer|l'offre
bargain|la bonne affaire
shopping|les courses/le shopping
trolley/shopping cart|le chariot/le caddie
basket|le panier
fitting room|la cabine d'essayage
brand|la marque
delivery|la livraison
order|la commande
refund|le remboursement
salary|le salaire
debt|la dette
loan|le prêt
savings|les économies
account|le compte
tax|l'impôt/la taxe
currency|la devise/la monnaie
exchange rate|le taux de change
to spend|dépenser
to save|économiser/épargner
to cost|coûter
to borrow|emprunter
to lend|prêter
to owe|devoir
to earn|gagner
to afford|avoir les moyens de
to order|commander
to deliver|livrer
to return|rendre/retourner
to exchange|échanger
to try on|essayer
to waste|gaspiller
to charge|faire payer/facturer
price tag|l'étiquette
purse|le porte-monnaie
counter|le comptoir
` },
{ name: 'Technologie', words: `
computer|l'ordinateur
laptop|l'ordinateur portable
screen|l'écran
keyboard|le clavier
printer|l'imprimante
battery|la batterie/la pile
charger|le chargeur
cable/wire|le câble/le fil
software|le logiciel
app|l'appli/l'application
website|le site web/le site internet
password|le mot de passe
username|le nom d'utilisateur
email|l'e-mail/le courriel
text message|le SMS/le texto
file|le fichier
folder|le dossier
download|le téléchargement
update|la mise à jour
network|le réseau
data|les données
link|le lien
search engine|le moteur de recherche
device|l'appareil
camera|l'appareil photo
headphones|le casque/les écouteurs
speaker|l'enceinte/le haut-parleur
remote control|la télécommande
switch|l'interrupteur
storage|le stockage
settings|les paramètres/les réglages
to download|télécharger
to upload|mettre en ligne/téléverser
to type|taper
to back up|sauvegarder
to delete|supprimer/effacer
to print|imprimer
to plug in|brancher
to switch on/to turn on|allumer
to switch off/to turn off|éteindre
to share|partager
to log in|se connecter
to log out|se déconnecter
to search|chercher/rechercher
to crash|planter
broken|cassé/en panne
wireless|sans fil
online|en ligne
offline|hors ligne
screenshot|la capture d'écran
` },
{ name: 'Adjectifs (2)', words: `
loud|fort/bruyant
soft|doux/mou
hard|dur
smooth|lisse
rough|rugueux
sharp|tranchant/aiguisé
round|rond
narrow|étroit
deep|profond
shallow|peu profond
thick|épais
thin|mince/fin
fat|gros
tall|grand
bright|lumineux/vif
dull|terne
sweet|sucré/doux
sour|acide/aigre
bitter|amer
salty|salé
spicy|épicé
tasty|savoureux/délicieux
raw|cru
cooked|cuit
fresh|frais
rotten|pourri
ripe|mûr
famous|célèbre
strange/weird|étrange/bizarre
usual|habituel
common|courant/commun
complicated|compliqué
useful|utile
useless|inutile
necessary|nécessaire
likely|probable
whole|entier
real|réel/vrai
fake|faux
private|privé
alive|vivant
dead|mort
asleep|endormi
awake|éveillé/réveillé
lucky|chanceux/qui a de la chance
careful|prudent/attentif
careless|négligent/imprudent
wild|sauvage
huge|énorme
tiny|minuscule
` },
{ name: 'Verbes (3)', words: `
to allow|permettre/autoriser
to avoid|éviter
to belong|appartenir
to compare|comparer
to complain|se plaindre
to describe|décrire
to deserve|mériter
to develop|développer
to disappear|disparaître
to discover|découvrir
to doubt|douter
to drop|laisser tomber/lâcher
to expect|s'attendre à
to fight|se battre/combattre
to follow|suivre
to forgive|pardonner
to grow|grandir/pousser
to guess|deviner
to hide|cacher/se cacher
to hit|frapper
to imagine|imaginer
to include|inclure
to increase|augmenter
to invite|inviter
to join|rejoindre
to kill|tuer
to knock|frapper/toquer
to lie (untruth)|mentir
to lie down|s'allonger
to mention|mentionner
to notice|remarquer
to offer|offrir/proposer
to own|posséder
to prefer|préférer
to promise|promettre
to protect|protéger
to prove|prouver
to reach|atteindre
to realise/to realize|se rendre compte
to refuse|refuser
to remove|retirer/enlever
to replace|remplacer
to seem|sembler/paraître
to shout|crier
to steal|voler
to succeed|réussir
to suggest|suggérer/proposer
to warn|avertir/prévenir
to wonder|se demander
to marry|épouser/se marier
` },
{ name: 'Santé & médecine', words: `
appointment|le rendez-vous
symptom|le symptôme
treatment|le traitement
prescription|l'ordonnance
pill/tablet|le comprimé/la pilule
drug|le médicament/la drogue
illness/disease|la maladie
wound|la plaie/la blessure
scar|la cicatrice
bruise|le bleu/l'ecchymose
burn|la brûlure
rash|les rougeurs/l'éruption cutanée
allergy|l'allergie
to sneeze|éternuer
to cough|tousser
to vomit/to throw up|vomir
to faint|s'évanouir
to bleed|saigner
to swell|gonfler/enfler
to recover|se rétablir/guérir
to examine|examiner
to treat|soigner/traiter
dizzy|étourdi/pris de vertige
pregnant|enceinte
blind|aveugle
deaf|sourd
disabled|handicapé
surgery|la chirurgie/l'opération
surgeon|le chirurgien
emergency room/A&E|les urgences
bandage|le pansement/le bandage
crutches|les béquilles
wheelchair|le fauteuil roulant
blood pressure|la tension artérielle
heartbeat|le battement de cœur
diet|le régime/l'alimentation
overweight|en surpoids
anxiety|l'anxiété
mental health|la santé mentale
insurance|l'assurance
side effect|l'effet secondaire
painkiller|l'antidouleur/l'analgésique
sore throat|le mal de gorge
a cold|le rhume
runny nose|le nez qui coule
toothache|le mal de dents
backache|le mal de dos
sprain|l'entorse
germ|le microbe
vaccine|le vaccin
` },
{ name: 'Société & politique', words: `
government|le gouvernement
law|la loi
rule|la règle
rights|les droits
duty|le devoir
election|l'élection
voter|l'électeur
mayor|le maire
minister|le ministre
parliament|le parlement
party|le parti/la fête
leader|le dirigeant/le chef
citizen|le citoyen
society|la société
community|la communauté
crowd|la foule
war|la guerre
peace|la paix
army|l'armée
soldier|le soldat
weapon|l'arme
enemy|l'ennemi
thief|le voleur
police officer|le policier
judge|le juge
court|le tribunal
lawyer|l'avocat
prison/jail|la prison
witness|le témoin
trial|le procès
freedom|la liberté
equality|l'égalité
poverty|la pauvreté
unemployment|le chômage
strike|la grève
protest|la manifestation
news|les nouvelles/les informations
newspaper|le journal
issue|le problème/la question
debate|le débat
power|le pouvoir
speech|le discours
to vote|voter
to elect|élire
to rule|gouverner/régner
to arrest|arrêter
to protest|manifester/protester
welfare|l'aide sociale
homeless|sans-abri/SDF
refugee|le réfugié
` },
{ name: 'Travail & entreprise', words: `
company|l'entreprise/la société
business|les affaires
office|le bureau
boss|le patron/le chef
manager|le responsable/le directeur
employee|l'employé/le salarié
colleague|le collègue
staff|le personnel
meeting|la réunion
interview|l'entretien
CV/résumé|le CV
career|la carrière
skill|la compétence
experience|l'expérience
internship|le stage
contract|le contrat
deadline|la date limite/l'échéance
task|la tâche
aim|l'objectif/le but
report|le rapport
sales|les ventes
supplier|le fournisseur
profit|le bénéfice/le profit
loss|la perte
growth|la croissance
industry|l'industrie
factory|l'usine
shift|le poste/le service
overtime|les heures supplémentaires
wage|le salaire
pay rise/raise|l'augmentation
promotion|la promotion
retirement|la retraite
unemployed|au chômage
self-employed|indépendant/à son compte
part-time|à temps partiel
full-time|à temps plein
to hire|embaucher/engager
to fire|licencier/virer
to resign|démissionner
to apply|postuler
to manage|gérer/diriger
to negotiate|négocier
to achieve|réaliser/accomplir
to sign|signer
to schedule|planifier/programmer
agreement|l'accord
advice|le conseil
workload|la charge de travail
headquarters|le siège social
` },
{ name: 'Loisirs, arts & médias', words: `
hobby|le passe-temps/le loisir
leisure|les loisirs
song|la chanson
singer|le chanteur
band|le groupe
stage|la scène
show|le spectacle/l'émission
audience|le public
film/movie|le film
actor|l'acteur
director|le réalisateur
series|la série
character|le personnage
plot|l'intrigue
painting|la peinture/le tableau
painter|le peintre
drawing|le dessin
exhibition|l'exposition
gallery|la galerie
novel|le roman
writer|l'écrivain
poem|le poème
poetry|la poésie
story|l'histoire
tale|le conte
comic book|la bande dessinée/la BD
cartoon|le dessin animé
channel|la chaîne
broadcast|l'émission/la diffusion
advertisement/ad|la publicité/la pub
headline|le gros titre
review|la critique/l'avis
photo/picture|la photo
photographer|le photographe
board game|le jeu de société
cards|les cartes
chess|les échecs
fishing|la pêche
hiking|la randonnée
gardening|le jardinage
knitting|le tricot
lyrics|les paroles
masterpiece|le chef-d'œuvre
rehearsal|la répétition
drums|la batterie
to paint|peindre
to record|enregistrer
to perform|jouer/se produire
to entertain|divertir
to collect|collectionner
` },
{ name: 'Environnement & sciences', words: `
environment|l'environnement
waste|les déchets
rubbish/trash|les ordures/les déchets
recycling|le recyclage
climate change|le changement climatique
global warming|le réchauffement climatique
greenhouse effect|l'effet de serre
renewable energy|l'énergie renouvelable
solar panel|le panneau solaire
wind turbine|l'éolienne
fuel|le carburant/le combustible
coal|le charbon
gas|le gaz
nuclear power|le nucléaire/l'énergie nucléaire
drought|la sécheresse
flood|l'inondation
earthquake|le tremblement de terre/le séisme
wildfire|le feu de forêt/l'incendie
species|l'espèce
wildlife|la faune
endangered|en voie de disparition/menacé
soil|le sol/la terre
research|la recherche
scientist|le scientifique
experiment|l'expérience
discovery|la découverte
evidence|les preuves
measurement|la mesure
lab/laboratory|le laboratoire
chemistry|la chimie
physics|la physique
cell|la cellule
space|l'espace
spaceship/spacecraft|le vaisseau spatial
gravity|la gravité/la pesanteur
steam|la vapeur
pressure|la pression
carbon footprint|l'empreinte carbone
tide|la marée
volcano|le volcan
to recycle|recycler
to pollute|polluer
to reduce|réduire
to measure|mesurer
to melt|fondre
to freeze|geler/congeler
to boil|bouillir
sustainable|durable
harmful|nocif/nuisible
eco-friendly|écologique
` },
{ name: 'Mots de liaison & adverbes', words: `
who|qui
what|quoi/que
where|où
when|quand
why|pourquoi
how|comment
however|cependant/pourtant
therefore|donc/par conséquent
although|bien que/quoique
because|parce que
because of|à cause de
so|donc/alors
but|mais
or|ou
if|si
unless|à moins que
whereas/while|alors que/tandis que
instead|plutôt/à la place
instead of|au lieu de
besides|en plus/d'ailleurs
moreover|de plus/en outre
meanwhile|pendant ce temps
otherwise|sinon/autrement
despite|malgré
almost|presque
enough|assez
quite|assez/plutôt
rather|plutôt
too|trop/aussi
very|très
really|vraiment
especially|surtout/particulièrement
probably|probablement
perhaps/maybe|peut-être
certainly|certainement
suddenly|soudain/tout à coup
quickly|vite/rapidement
slowly|lentement
carefully|soigneusement/prudemment
easily|facilement
hardly|à peine
nearly|presque
together|ensemble
alone|seul
everywhere|partout
nowhere|nulle part
somewhere|quelque part
anyway|de toute façon
indeed|en effet
finally|enfin/finalement
at least|au moins
at first|d'abord/au début
then|puis/ensuite/alors
yet|pourtant/encore
also|aussi/également
unfortunately|malheureusement
` },
{ name: 'Verbes avancés', words: `
to acknowledge|reconnaître/admettre
to admit|admettre/avouer
to adjust|ajuster/régler
to approve|approuver
to argue|se disputer/argumenter
to assume|supposer
to blame|reprocher/blâmer
to bother|déranger/embêter
to cheat|tricher
to claim|affirmer/prétendre
to commit|commettre/s'engager
to consider|envisager/considérer
to convince|convaincre
to deal with|s'occuper de/gérer
to deny|nier
to emphasise/to emphasize|souligner/insister sur
to enforce|faire respecter/appliquer
to estimate|estimer/évaluer
to flee|fuir/s'enfuir
to gather|rassembler/réunir
to handle|gérer/manier
to imply|sous-entendre/impliquer
to intend|avoir l'intention de/compter
to involve|impliquer/comporter
to lack|manquer de
to lead|mener/diriger
to maintain|maintenir/entretenir
to obey|obéir
to obtain|obtenir
to occur|se produire/arriver
to overcome|surmonter
to persuade|persuader
to pursue|poursuivre
to rely on|compter sur/dépendre de
to remind|rappeler
to require|exiger/nécessiter
to reveal|révéler
to seek|chercher/rechercher
to settle|s'installer/régler
to shake|secouer/trembler
to spread|répandre/étaler
to struggle|lutter/avoir du mal
to suffer|souffrir
to supply|fournir
to support|soutenir
to surround|entourer
to threaten|menacer
to weigh|peser
to whisper|chuchoter
to yell|hurler
` },
{ name: 'Adjectifs avancés', words: `
accurate|précis/exact
aware|conscient
blurry|flou
brief|bref
cautious|prudent
challenging|exigeant/stimulant
clumsy|maladroit
cosy/cozy|douillet/confortable
eager|désireux/impatient
efficient|efficace
elderly|âgé
entire|entier
exhausted|épuisé
fair|juste/équitable
fierce|féroce/acharné
genuine|authentique/véritable
gloomy|sombre/morose
graceful|gracieux
greedy|gourmand/avide
guilty|coupable
harsh|dur/sévère
humble|humble/modeste
keen|enthousiaste/passionné
messy|en désordre/désordonné
naughty|vilain/coquin
obvious|évident
odd|bizarre/impair
overwhelming|accablant/écrasant
painful|douloureux
pleasant|agréable
reliable|fiable
reluctant|réticent
scarce|rare
severe|grave/sévère
silly|idiot/bête
steady|stable/régulier
steep|raide/escarpé
sticky|collant
stiff|raide/rigide
sturdy|solide/robuste
subtle|subtil
suitable|adapté/approprié
thorough|minutieux/approfondi
tough|dur/coriace
upset|contrarié/bouleversé
willing|prêt à/disposé à
worthwhile|qui en vaut la peine
gorgeous|magnifique/superbe
vivid|vif/éclatant
awkward|gênant/maladroit
` },
{ name: 'Verbes à particule & expressions', words: `
to give up|abandonner/renoncer
to look for|chercher
to look after|s'occuper de
to look forward to|avoir hâte de
to find out|découvrir/apprendre
to come back|revenir
to go back|retourner/rentrer
to go out|sortir
to get on|monter (dans)
to get off|descendre (de)
to get along|s'entendre
to get over|se remettre de
to carry on|continuer
to set up|installer/mettre en place
to turn down|refuser/baisser
to turn up|arriver/se pointer
to put off|reporter/remettre à plus tard
to put up with|supporter
to run out of|être à court de/manquer de
to take care of|prendre soin de/s'occuper de
to break down|tomber en panne
to bring up|élever/aborder
to call off|annuler
to fill in|remplir
to hang out|traîner/sortir
to hold on|patienter/tenir bon
to make up|inventer/se réconcilier
to pick up|ramasser/aller chercher
to point out|signaler/faire remarquer
to show off|frimer/se vanter
to slow down|ralentir
to calm down|se calmer
to cheer up|remonter le moral
to figure out|comprendre/trouver
to come up with|trouver/avoir l'idée de
to work out|s'entraîner/résoudre
to sort out|régler/arranger
to throw away|jeter
to grow up|grandir
to sit down|s'asseoir
to stand up|se lever
it's up to you|c'est toi qui décides/c'est à toi de voir
never mind|peu importe/ce n'est pas grave
no way|pas question
by the way|au fait
on purpose|exprès
in a hurry|pressé/à la hâte
it doesn't matter|ça n'a pas d'importance
how come|comment ça se fait
to be about to|être sur le point de
` },
{ name: 'Faux amis & pièges', words: `
actually|en fait/en réalité
eventually|finalement/au bout du compte
currently|actuellement
to attend|assister à/participer à
to assist|aider
to pretend|faire semblant
sensible|raisonnable/sensé
sensitive|sensible
bookshop/bookstore|la librairie
luck|la chance
chance|l'occasion/la possibilité
opportunity|l'occasion/l'opportunité
large|grand/gros
deception|la tromperie
to deceive|tromper
disappointment|la déception
to demand|exiger
college|l'université/la fac
high school|le lycée
to check|vérifier
achievement|la réussite/l'accomplissement
lecture|le cours magistral/la conférence
reading|la lecture
relatives|les proches/la famille
fabric|le tissu
location|l'emplacement/le lieu
preservative|le conservateur
cellar|la cave
to injure|blesser
to bless|bénir
to remain|demeurer/rester
mean|méchant/radin
petrol/gasoline|l'essence
apology|les excuses
envy|la jalousie/l'envie
to resume|reprendre
summary|le résumé
sympathetic|compatissant
tissue|le mouchoir en papier
raisin|le raisin sec
prune|le pruneau
plum|la prune
gentle|doux
to rob|voler/cambrioler
bathrobe|le peignoir
editor|le rédacteur
publisher|l'éditeur
argument|la dispute
agenda|l'ordre du jour
diary|l'agenda/le journal intime
` },
{ name: 'La cuisine & les ustensiles', words: `
saucepan|la casserole
frying pan|la poêle
pot (for cooking)|la marmite/le faitout
lid|le couvercle
whisk|le fouet
ladle|la louche
spatula|la spatule
wooden spoon|la cuillère en bois
teaspoon|la petite cuillère/la cuillère à café
tablespoon|la cuillère à soupe
grater|la râpe
peeler|l'éplucheur/l'économe
colander|la passoire
sieve|le tamis
chopping board/cutting board|la planche à découper
rolling pin|le rouleau à pâtisserie
salad bowl|le saladier
tray|le plateau
baking tray/baking sheet|la plaque de four/la plaque à pâtisserie
cake tin/cake pan|le moule à gâteau
kettle|la bouilloire
toaster|le grille-pain
microwave|le micro-ondes
blender|le mixeur/le blender
corkscrew|le tire-bouchon
bottle opener|le décapsuleur/l'ouvre-bouteille
can opener/tin opener|l'ouvre-boîte
jug/pitcher|le pichet/la carafe
apron|le tablier
oven glove/oven mitt|le gant de cuisine/la manique
tea towel/dish towel|le torchon
freezer|le congélateur
hob/cooktop|la plaque de cuisson/la table de cuisson
worktop/countertop|le plan de travail
recipe|la recette
timer|le minuteur
leftovers|les restes
to peel|éplucher/peler
to chop|hacher/couper en morceaux
to slice|couper en tranches/trancher
to grate|râper
to stir|remuer
to mix|mélanger
to fry|faire frire/frire
to bake|cuire au four/faire cuire au four
to roast|rôtir/faire rôtir
to simmer|mijoter/faire mijoter
to drain|égoutter
to pour|verser
to season|assaisonner
to set the table|mettre la table/mettre le couvert
to do the washing-up/to do the dishes|faire la vaisselle
` },
{ name: 'Fruits, légumes & épicerie', words: `
cherry|la cerise
raspberry|la framboise
blueberry|la myrtille
blackberry|la mûre
pineapple|l'ananas
watermelon|la pastèque
apricot|l'abricot
fig|la figue
grapefruit|le pamplemousse
lime (fruit)|le citron vert
coconut|la noix de coco
mango|la mangue
walnut|la noix
hazelnut|la noisette
almond|l'amande
peanut|la cacahuète/l'arachide
chestnut|la châtaigne
cucumber|le concombre
courgette/zucchini|la courgette
aubergine/eggplant|l'aubergine
bell pepper/sweet pepper|le poivron
cabbage|le chou
cauliflower|le chou-fleur
spinach|les épinards
leek|le poireau
pea|le petit pois
green bean|le haricot vert
mushroom|le champignon
sweetcorn/corn|le maïs
pumpkin|la citrouille/le potiron
beetroot/beet|la betterave
lentils|les lentilles
turnip|le navet
parsley|le persil
shallot|l'échalote
grocer's/grocery store|l'épicerie
greengrocer's|le primeur/le marchand de fruits et légumes
tin/can (of food)|la boîte de conserve/la conserve
jar|le bocal/le pot
packet|le paquet
slice|la tranche
pinch (of salt)|la pincée
yeast|la levure
vinegar|le vinaigre
mustard|la moutarde
jam|la confiture
ham|le jambon
sausage|la saucisse
frozen food|les surgelés
organic|bio/biologique
best-before date/expiry date|la date de péremption/la date limite de consommation
aisle|le rayon
` },
{ name: 'Au restaurant & au café', words: `
waiter|le serveur
waitress|la serveuse
menu|la carte/le menu
starter/appetizer|l'entrée
main course|le plat principal
dish|le plat
side dish|l'accompagnement/la garniture
dish of the day/today's special|le plat du jour
set menu|la formule/le menu à prix fixe
tip (money)|le pourboire
chef|le chef cuisinier/le chef de cuisine
head waiter|le maître d'hôtel
regular (customer)|l'habitué
napkin|la serviette de table
tablecloth|la nappe
cutlery|les couverts
teapot|la théière
straw|la paille
ice cube|le glaçon
tap water|l'eau du robinet
sparkling water|l'eau gazeuse/l'eau pétillante
still water|l'eau plate
drink|la boisson
soft drink|le soda/la boisson non alcoolisée
draught beer/draft beer|la bière pression
sugar lump/sugar cube|le morceau de sucre
pastry|la pâtisserie/la viennoiserie
snack|l'en-cas/le casse-croûte
rare (meat)|saignant
medium (meat)|à point
well done (meat)|bien cuit
French fries/chips (UK)|les frites
salad dressing|la vinaigrette
seafood|les fruits de mer
prawn/shrimp|la crevette
lamb|l'agneau
veal|le veau
salmon|le saumon
mussels|les moules
oyster|l'huître
stew|le ragoût
ice cream|la glace/la crème glacée
whipped cream|la chantilly/la crème fouettée
pancake|la crêpe
waffle|la gaufre
takeaway/takeout|le plat à emporter
to eat in|manger sur place
to recommend|recommander/conseiller
to serve|servir
to split the bill|partager l'addition
vegetarian|végétarien
enjoy your meal|bon appétit
` },
{ name: 'Le corps (2) & les gestes', words: `
forehead|le front
eyebrow|le sourcil
eyelash|le cil
eyelid|la paupière
cheek|la joue
chin|le menton
jaw|la mâchoire
throat|la gorge
nostril|la narine
temple (side of the head)|la tempe
gums|les gencives
fingernail|l'ongle
palm (of the hand)|la paume
fist|le poing
little finger/pinkie|le petit doigt/l'auriculaire
thigh|la cuisse
calf (of the leg)|le mollet
heel|le talon
shin|le tibia
buttocks/bottom (body)|les fesses
belly button/navel|le nombril
armpit|l'aisselle
breast|le sein
gesture|le geste
handshake|la poignée de main
to nod|hocher la tête/faire oui de la tête
to shake one's head|secouer la tête/faire non de la tête
to shrug|hausser les épaules
to wink|faire un clin d'œil
to blink|cligner des yeux
to frown|froncer les sourcils
to wave|faire signe de la main/saluer de la main
to point|montrer du doigt/pointer du doigt
to clap|applaudir/taper des mains
to hug|serrer dans ses bras/faire un câlin
to kiss|embrasser
to shake hands|se serrer la main/serrer la main
to scratch|gratter/se gratter
to grab|saisir/empoigner
to stroke|caresser
to tickle|chatouiller
to pinch|pincer
to kneel|s'agenouiller/se mettre à genoux
to bend down|se baisser
to lean|se pencher/s'appuyer
to cross one's legs|croiser les jambes
to raise one's hand|lever la main
to yawn|bâiller
to blush|rougir
to chew|mâcher
to swallow|avaler
to rub|frotter
` },
{ name: 'La famille élargie & les relations', words: `
grandson|le petit-fils
granddaughter|la petite-fille
grandchildren|les petits-enfants
great-grandparents|les arrière-grands-parents
nephew|le neveu
niece|la nièce
godfather|le parrain
godmother|la marraine
father-in-law|le beau-père
mother-in-law|la belle-mère
son-in-law|le gendre/le beau-fils
daughter-in-law|la belle-fille/la bru
brother-in-law|le beau-frère
sister-in-law|la belle-sœur
in-laws|la belle-famille/les beaux-parents
half-brother|le demi-frère
stepfamily/blended family|la famille recomposée
siblings|les frères et sœurs
twin|le jumeau/la jumelle
only child|l'enfant unique
eldest (child)|l'aîné/l'aînée
youngest (child)|le benjamin/le petit dernier/le cadet
orphan|l'orphelin/l'orpheline
widow|la veuve
widower|le veuf
spouse|le conjoint/l'époux
boyfriend|le petit ami/le petit copain
girlfriend|la petite amie/la petite copine
partner|le compagnon/la compagne/le partenaire
engagement (before marriage)|les fiançailles
single (not married)|célibataire
married|marié
to get engaged|se fiancer
to fall in love|tomber amoureux
to break up|rompre/se séparer
to take after|tenir de/ressembler à
ancestor|l'ancêtre
family tree|l'arbre généalogique
relationship|la relation
friendship|l'amitié
best friend|le meilleur ami/la meilleure amie
flatmate/roommate|le colocataire/le coloc
stranger|l'inconnu
household|le foyer/le ménage
childhood|l'enfance
teenager|l'adolescent/l'ado
surname/last name|le nom de famille
first name|le prénom
nickname|le surnom
birth|la naissance
death|la mort/le décès
to trust|faire confiance à
` },
{ name: 'Bricolage & outils', words: `
DIY|le bricolage
tool|l'outil
toolbox|la boîte à outils
hammer|le marteau
nail|le clou
screw|la vis
screwdriver|le tournevis
drill|la perceuse
saw|la scie
spanner/wrench|la clé à molette/la clé plate
pliers|la pince
ladder|l'échelle
stepladder|l'escabeau
tape measure|le mètre ruban/le mètre
glue|la colle
sandpaper|le papier de verre
paintbrush|le pinceau
paint roller|le rouleau à peinture
bolt|le boulon
nut (for a bolt)|l'écrou
hook|le crochet
rope|la corde
string|la ficelle
adhesive tape/sticky tape|le ruban adhésif/le scotch
plank of wood|la planche de bois
axe/ax|la hache
workbench|l'établi
workshop|l'atelier
extension lead/extension cord|la rallonge
pipe|le tuyau
leak|la fuite
brick|la brique
tile|le carreau/le carrelage
wallpaper|le papier peint
hinge|la charnière/le gond
hole|le trou
crack|la fissure
hardware store/DIY store|la quincaillerie/le magasin de bricolage
handyman|le bricoleur/l'homme à tout faire
instructions|le mode d'emploi/la notice
to drill|percer
to saw|scier
to screw|visser
to unscrew|dévisser
to nail|clouer
to glue|coller
to sand|poncer
to hang (a picture)|accrocher/suspendre
to tighten|serrer/resserrer
to loosen|desserrer
to assemble|assembler/monter
to take apart/to dismantle|démonter
` },
{ name: 'Le jardin & les plantes', words: `
lawn|la pelouse/le gazon
lawnmower|la tondeuse
hedge|la haie
bush|le buisson
shrub|l'arbuste
seed|la graine
bulb (plant)|le bulbe
houseplant|la plante d'intérieur/la plante verte
flowerpot|le pot de fleurs
watering can|l'arrosoir
hose/hosepipe|le tuyau d'arrosage
spade|la bêche
shovel|la pelle
rake|le râteau
wheelbarrow|la brouette
secateurs/pruning shears|le sécateur
greenhouse|la serre
garden shed|l'abri de jardin/la cabane de jardin
fence|la clôture
gate|le portail
path|l'allée/le chemin
pond|la mare/le bassin
vegetable garden|le potager
orchard|le verger
flower bed|le parterre/le massif de fleurs
weed|la mauvaise herbe
fertiliser/fertilizer|l'engrais
stem|la tige
thorn|l'épine
bud|le bourgeon
tree trunk|le tronc
bark (of a tree)|l'écorce
pine tree|le pin
oak|le chêne
palm tree|le palmier
ivy|le lierre
moss|la mousse
daisy|la marguerite/la pâquerette
sunflower|le tournesol
poppy|le coquelicot
dandelion|le pissenlit
herbs|les herbes aromatiques/les fines herbes
to water|arroser
to plant|planter
to sow|semer
to dig|creuser/bêcher
to prune|tailler
to pick (flowers)|cueillir
to bloom/to blossom|fleurir/s'épanouir
to wilt/to wither|se faner/faner
to mow|tondre
to weed|désherber
` },
{ name: 'Les métiers (1)', words: `
baker|le boulanger/la boulangère
butcher|le boucher/la bouchère
fishmonger|le poissonnier/la poissonnière
grocer|l'épicier/l'épicière
pastry chef|le pâtissier/la pâtissière
florist|le fleuriste
shopkeeper|le commerçant/la commerçante
jeweller/jeweler|le bijoutier/la bijoutière
hairdresser|le coiffeur/la coiffeuse
barber|le barbier
beautician|l'esthéticienne/l'esthéticien
tailor|le tailleur
dressmaker|la couturière
shoemaker/cobbler|le cordonnier
locksmith|le serrurier
plumber|le plombier
electrician|l'électricien
carpenter|le menuisier/le charpentier
builder|le maçon/l'ouvrier du bâtiment
roofer|le couvreur
decorator|le peintre en bâtiment
mechanic|le mécanicien/le garagiste
craftsman|l'artisan
apprentice|l'apprenti
gardener|le jardinier
farmer|l'agriculteur/le fermier
fisherman|le pêcheur
miner|le mineur
lumberjack|le bûcheron
shepherd|le berger/la bergère
beekeeper|l'apiculteur
factory worker|l'ouvrier/l'ouvrier d'usine
postman/mail carrier|le facteur/la factrice
delivery driver|le livreur/la livreuse
courier|le coursier
removal man/mover|le déménageur
taxi driver|le chauffeur de taxi
lorry driver/truck driver|le routier/le chauffeur routier
firefighter/fireman|le pompier
security guard|le vigile/l'agent de sécurité
caretaker/janitor|le gardien/le concierge
cleaner|l'agent d'entretien/la femme de ménage
bin man/garbage collector|l'éboueur
bartender/barman|le barman
nanny|la nounou/la nourrice
housewife|la femme au foyer
sailor|le marin
lifeguard|le maître-nageur/le sauveteur
customs officer|le douanier
flight attendant|l'hôtesse de l'air/le steward
receptionist|le réceptionniste/l'hôtesse d'accueil
trade (profession)|le métier
` },
{ name: 'Les métiers (2)', words: `
vet/veterinarian|le vétérinaire/le véto
midwife|la sage-femme
paramedic|l'ambulancier/le secouriste
physiotherapist/physio|le kinésithérapeute/le kiné
care assistant/carer|l'aide-soignant/l'auxiliaire de vie
GP/general practitioner|le médecin généraliste/le généraliste
optician|l'opticien
speech therapist|l'orthophoniste
social worker|l'assistant social/l'assistante sociale/le travailleur social
primary school teacher|le professeur des écoles/l'instituteur/l'institutrice
headteacher/principal|le directeur d'école/le proviseur
librarian|le bibliothécaire
bookseller|le libraire
researcher|le chercheur/la chercheuse
translator|le traducteur/la traductrice
interpreter|l'interprète
engineer|l'ingénieur
IT specialist|l'informaticien/l'informaticienne
software developer|le développeur/le programmeur
graphic designer|le graphiste
accountant|le comptable
banker|le banquier
estate agent/real estate agent|l'agent immobilier
civil servant|le fonctionnaire
office worker/clerk|l'employé de bureau
tour guide|le guide touristique/le guide
CEO|le PDG/le directeur général
businessman|l'homme d'affaires
businesswoman|la femme d'affaires
salesman/sales representative|le commercial/le représentant
recruiter|le recruteur
freelancer|le freelance/le travailleur indépendant
trainee|le stagiaire
apprenticeship|l'apprentissage
volunteer|le bénévole
retiree/pensioner|le retraité
job seeker|le demandeur d'emploi
comedian|l'humoriste
stuntman|le cascadeur
workplace|le lieu de travail
vocational training|la formation professionnelle
to earn a living|gagner sa vie
well-paid|bien payé
badly paid/low-paid|mal payé
tutor|le professeur particulier/le tuteur
instructor|le moniteur/l'instructeur
airline pilot|le pilote de ligne
air traffic controller|l'aiguilleur du ciel/le contrôleur aérien
cook (person)|le cuisinier
sick leave|l'arrêt maladie/le congé maladie
maternity leave|le congé maternité
day off|le jour de congé/le congé
` },
{ name: 'La voiture & la route', words: `
steering wheel|le volant
wheel|la roue
tyre/tire|le pneu
puncture/flat tyre/flat tire|la crevaison/le pneu crevé
brake|le frein
engine|le moteur
bonnet (car)/hood (car)|le capot
trunk (of a car)|le coffre
windscreen/windshield|le pare-brise
windscreen wiper/windshield wiper|l'essuie-glace
headlight|le phare
indicator/turn signal|le clignotant
horn (car)|le klaxon
seat belt|la ceinture de sécurité
clutch|l'embrayage
gearbox|la boîte de vitesses
rear-view mirror|le rétroviseur
number plate/license plate|la plaque d'immatriculation
dashboard|le tableau de bord
spare wheel|la roue de secours
petrol station/gas station|la station-service
driving licence/driver's license|le permis de conduire
motorway/highway|l'autoroute
toll|le péage
lane|la voie/la file
roundabout|le rond-point
bend (in the road)|le virage
traffic jam|l'embouteillage/le bouchon
traffic|la circulation
rush hour|l'heure de pointe
road sign|le panneau/le panneau de signalisation
speed limit|la limitation de vitesse
speed camera|le radar
fine (penalty)|l'amende/la contravention
pedestrian|le piéton
zebra crossing/crosswalk|le passage piéton/le passage clouté
one-way street|le sens unique/la rue à sens unique
dead end|l'impasse/le cul-de-sac
motorbike/motorcycle|la moto
van|la camionnette/le fourgon
tow truck/breakdown truck|la dépanneuse
breakdown|la panne
car crash|l'accident de voiture/la collision
to fill up|faire le plein
to overtake|doubler/dépasser
to park|se garer/stationner
to reverse|faire marche arrière/reculer
to give way/to yield|céder le passage
to skid|déraper
to hitchhike|faire du stop/faire de l'auto-stop
to speed up|accélérer
to brake|freiner
` },
{ name: 'Sorties & temps libre', words: `
outing|la sortie
free time/spare time|le temps libre
play (theatre)|la pièce de théâtre
gig|le concert
nightclub|la boîte de nuit
nightlife|la vie nocturne
funfair|la fête foraine
amusement park/theme park|le parc d'attractions
roller coaster|les montagnes russes
merry-go-round/carousel|le manège
circus|le cirque
walk|la promenade/la balade
day trip|l'excursion
guided tour|la visite guidée
swimming pool|la piscine
ice rink|la patinoire
queue/line (of people)|la file d'attente
box office|la billetterie/le guichet
entrance fee|le prix d'entrée/le droit d'entrée
opening hours|les horaires d'ouverture
sold out|complet
row (of seats)|le rang/la rangée
interval/intermission|l'entracte
performance|la représentation
entertainment|le divertissement/les distractions
crossword|les mots croisés
jigsaw/jigsaw puzzle|le puzzle
riddle|la devinette/l'énigme
video game|le jeu vidéo
dice|les dés/le dé
darts|les fléchettes
pottery|la poterie
sewing|la couture
flea market|le marché aux puces/la brocante
car boot sale/yard sale|le vide-grenier
window-shopping|le lèche-vitrine
picnic|le pique-nique
sleepover|la soirée pyjama
get-together|la réunion entre amis/la petite fête
member|le membre/l'adhérent
busker|le musicien de rue
hide-and-seek|le cache-cache
playground|l'aire de jeux
to have fun|s'amuser
to get bored|s'ennuyer
to go for a walk|se promener/faire une promenade
to go for a drink|aller boire un verre/prendre un verre
to go clubbing|aller en boîte
to meet up|se retrouver/se donner rendez-vous
to stay in|rester à la maison/rester chez soi
to treat oneself|se faire plaisir
to queue/to stand in line|faire la queue
` },
{ name: 'Les sports (2) : disciplines & équipement', words: `
swimming|la natation
running|la course à pied
cycling|le cyclisme
horse riding/horseback riding|l'équitation
sailing|la voile
rowing|l'aviron
diving|la plongée
rock climbing/climbing|l'escalade
wrestling|la lutte
fencing|l'escrime
archery|le tir à l'arc
weightlifting|l'haltérophilie
athletics/track and field|l'athlétisme
ice skating/skating|le patinage
long jump|le saut en longueur
high jump|le saut en hauteur
pole vault|le saut à la perche
hurdles|la course de haies
relay|le relais
javelin|le javelot
racket/racquet|la raquette
net|le filet
swimming goggles|les lunettes de natation
ice skates|les patins à glace
saddle|la selle
boxing gloves|les gants de boxe
shin pads/shin guards|les protège-tibias
jersey (sports)|le maillot
shorts|le short
tracksuit|le survêtement/le jogging
football boots/cleats|les chaussures de foot/les crampons
stopwatch|le chronomètre/le chrono
scoreboard|le tableau d'affichage
finish line|la ligne d'arrivée
lap (of a track)|le tour
running track|la piste/la piste d'athlétisme
tennis court|le court de tennis
stadium|le stade
diving board|le plongeoir
fan (sports)|le supporter/le fan
opponent|l'adversaire
goalkeeper|le gardien de but
half-time|la mi-temps
draw (match)|le match nul
extra time|les prolongations
to dive|plonger
to ride (a horse)|monter à cheval
to skate|patiner
to row|ramer
to sail|faire de la voile/naviguer
to tackle|tacler/plaquer
to cheer|encourager/acclamer
` },
{ name: 'Salle de bain & hygiène', words: `
toothbrush|la brosse à dents
toothpaste|le dentifrice
dental floss|le fil dentaire
mouthwash|le bain de bouche
shampoo|le shampooing/le shampoing
conditioner (hair)|l'après-shampooing
shower gel|le gel douche
bubble bath|le bain moussant
hairbrush|la brosse à cheveux
comb|le peigne
hairdryer|le sèche-cheveux
razor|le rasoir
shaving foam/shaving cream|la mousse à raser
toilet paper|le papier toilette/le papier hygiénique
tap/faucet|le robinet
shower head|le pommeau de douche
shower curtain|le rideau de douche
bath mat|le tapis de bain
towel rail|le porte-serviettes
flannel/washcloth|le gant de toilette
sponge|l'éponge
cotton bud/cotton swab|le coton-tige
nail clippers|le coupe-ongles
nail file|la lime à ongles
tweezers|la pince à épiler
bathroom scale|le pèse-personne
laundry basket|le panier à linge
toiletries|les articles de toilette/les produits de toilette
washbag/toiletry bag|la trousse de toilette
medicine cabinet|l'armoire à pharmacie
moisturiser/moisturizer|la crème hydratante
nappy/diaper|la couche
slippers|les chaussons/les pantoufles
dandruff|les pellicules
bad breath|la mauvaise haleine
mould/mold|la moisissure
limescale|le calcaire
bleach|l'eau de Javel
to rinse|rincer
to dry (oneself)|se sécher/sécher
to comb|peigner/se peigner
to brush one's teeth|se brosser les dents
to floss|passer le fil dentaire
to soak|tremper/faire tremper
to flush (the toilet)|tirer la chasse/tirer la chasse d'eau
to take a bath/to have a bath|prendre un bain
to blow-dry|faire un brushing/sécher au sèche-cheveux
to wipe|essuyer
to get washed|se laver/faire sa toilette
smelly|qui sent mauvais/malodorant
damp|humide
slippery|glissant
` },
{ name: 'Objets du quotidien', words: `
box|la boîte
cardboard box|le carton
stamp|le timbre
scissors|les ciseaux
torch/flashlight|la lampe de poche
candle|la bougie
matches|les allumettes
lighter|le briquet
cushion|le coussin
alarm clock|le réveil
keyring/key ring|le porte-clés
handbag|le sac à main
briefcase|le porte-documents/l'attaché-case
ID card|la carte d'identité
stapler|l'agrafeuse
paper clip|le trombone
drawing pin/thumbtack|la punaise
highlighter|le surligneur/le fluo
felt-tip pen/marker|le feutre/le marqueur
hanger/coat hanger|le cintre
iron (appliance)|le fer à repasser
ironing board|la planche à repasser
vacuum cleaner/hoover|l'aspirateur
broom|le balai
dustpan|la pelle à poussière
bucket|le seau
mop|la serpillière
cloth (for cleaning)/duster|le chiffon
clothes peg/clothespin|la pince à linge
clothesline|la corde à linge
bin bag/garbage bag|le sac-poubelle
needle|l'aiguille
thread|le fil à coudre
safety pin|l'épingle à nourrice
lock|la serrure
padlock|le cadenas
doormat|le paillasson
picture frame|le cadre
poster|l'affiche/le poster
handkerchief|le mouchoir
water bottle|la gourde
calculator|la calculatrice
rubber band/elastic band|l'élastique
duvet/quilt|la couette
bedside table|la table de nuit/la table de chevet
chest of drawers|la commode
stool|le tabouret
pushchair/stroller|la poussette
toy|le jouet
teddy bear|l'ours en peluche/le nounours
doll|la poupée
electric fan|le ventilateur
` },
{ name: 'Verbes courants (4)', words: `
to cut|couper
to stop|s'arrêter/arrêter/cesser
to become|devenir
to happen|se passer/avoir lieu
to let|laisser
to be born|naître
to die|mourir
to wish|souhaiter
to add|ajouter
to burn|brûler
to blow|souffler
to cover|couvrir/recouvrir
to fold|plier
to tie|nouer/attacher
to untie|dénouer/détacher
to wrap|emballer/envelopper
to tear|déchirer
to lock|fermer à clé/verrouiller
to unlock|déverrouiller
to ring|sonner
to press|appuyer sur/appuyer
to empty|vider
to spill|renverser
to sew|coudre
to iron|repasser
to sweep|balayer
to hoover/to vacuum|passer l'aspirateur
to dust|faire la poussière/épousseter
to do the laundry|faire la lessive
to make the bed|faire le lit
to smoke|fumer
to plan|prévoir/organiser
to destroy|détruire
to damage|abîmer/endommager
to escape|s'échapper/s'évader
to hunt|chasser
to chase|pourchasser/courir après
to bet|parier
to dare|oser
to punish|punir
to thank|remercier
to cause|causer/provoquer
to dream|rêver
to annoy|agacer/énerver
to frighten/to scare|effrayer/faire peur à
to prevent|empêcher
to spoil|gâcher/gâter
to sting|piquer
to get used to|s'habituer à
to welcome|accueillir
to tease|taquiner
to shrink|rétrécir
` },
{ name: 'Description physique', words: `
freckles|les taches de rousseur
wrinkle|la ride
beard|la barbe
bearded|barbu
moustache/mustache|la moustache
goatee|le bouc
sideburns|les favoris/les pattes
clean-shaven|rasé de près/sans barbe
bald|chauve
curly|bouclé/frisé
wavy|ondulé
straight hair|les cheveux raides
blond/blonde|blond
red-haired/ginger|roux
brunette|la brune
ponytail|la queue de cheval
plait/braid|la tresse
fringe/bangs|la frange
bun (hair)|le chignon
lock of hair|la mèche
dimple|la fossette
beauty spot|le grain de beauté
birthmark|la tache de naissance
tattoo|le tatouage
complexion|le teint
tanned|bronzé
fair-skinned|à la peau claire
dark-skinned|à la peau mate/à la peau foncée
build (body)|la carrure/la corpulence
slim|mince
slender|svelte/élancé
skinny|maigre
lanky|dégingandé
plump|dodu/rondelet
chubby|potelé/joufflu
stocky|trapu
well-built|bien bâti/costaud
broad-shouldered|large d'épaules
hunched/stooped|voûté
attractive|attirant/séduisant
scruffy|négligé/débraillé
hairy|poilu
middle-aged|d'âge mûr
left-handed|gaucher
looks|le physique
facial features|les traits du visage/les traits
to resemble/to look like|ressembler à
to put on weight/to gain weight|grossir/prendre du poids
to lose weight|maigrir/perdre du poids
to go grey/to go gray|grisonner
wrinkled|ridé
right-handed|droitier
double chin|le double menton
` },
{ name: 'Personnalité (2)', words: `
cheerful|joyeux/gai
friendly|amical/sympathique
outgoing|sociable/extraverti
talkative|bavard
easy-going|facile à vivre/accommodant
laid-back|décontracté/relax
hard-working|travailleur/bosseur
thoughtful|attentionné/prévenant
caring|bienveillant
warm-hearted|chaleureux
affectionate|affectueux/tendre
helpful|serviable
understanding|compréhensif
open-minded|ouvert d'esprit
narrow-minded|borné/étroit d'esprit
bossy|autoritaire
big-headed|prétentieux/qui a la grosse tête
vain|vaniteux
boastful|vantard
self-centred/self-centered|égocentrique
trustworthy|digne de confiance
loyal|fidèle/loyal
dishonest|malhonnête
sneaky|sournois
two-faced|hypocrite
grumpy|grincheux/ronchon
bad-tempered|qui a mauvais caractère/coléreux
moody|lunatique/d'humeur changeante
touchy|susceptible
cheeky|effronté/culotté
spoilt/spoiled|gâté
tactful|plein de tact/diplomate
witty|spirituel/plein d'esprit
absent-minded|distrait/tête en l'air
bold|audacieux/hardi
reckless|téméraire/irréfléchi
cowardly|lâche
childish|puéril/enfantin
wise|sage
gullible|crédule/naïf
nosy/nosey|indiscret/fouineur
sulky|boudeur
fussy|tatillon/pointilleux
well-mannered|bien élevé
cunning|rusé
gifted|doué
outspoken|qui a son franc-parler/direct
down-to-earth|qui a les pieds sur terre/réaliste
insecure|peu sûr de soi/complexé
flaw|le défaut
weakness|la faiblesse/le point faible
sense of humour/sense of humor|le sens de l'humour
` },
{ name: 'Communication & conversation', words: `
chat|la discussion/le bavardage
small talk|les banalités/la conversation légère
gossip|les ragots/les potins/les commérages
rumour/rumor|la rumeur
joke|la blague/la plaisanterie
topic|le thème/le sujet de conversation
tone (of voice)|le ton
remark|la remarque
request|la demande/la requête
greeting|la salutation
misunderstanding|le malentendu
truth|la vérité
lie (untruth)|le mensonge
hint|l'allusion/le sous-entendu
slang|l'argot
swear word|le gros mot/le juron
pronunciation|la prononciation
translation|la traduction
mother tongue|la langue maternelle
native speaker|le locuteur natif
fluently|couramment
body language|le langage corporel
eye contact|le contact visuel/le regard
sign language|la langue des signes
word of mouth|le bouche-à-oreille
chatterbox|le moulin à paroles/la pipelette
pen pal/pen friend|le correspondant
phone call|l'appel/le coup de fil
voicemail|la messagerie vocale/le répondeur
to chat|bavarder/discuter
to confide in|se confier à
to interrupt|interrompre/couper la parole
to apologise/to apologize|s'excuser
to greet|saluer/accueillir
to introduce (someone)|présenter
to discuss|discuter de/débattre de
to agree|être d'accord
to disagree|ne pas être d'accord
to reassure|rassurer
to stammer/to stutter|bégayer
to mean|vouloir dire/signifier
to make sense|avoir du sens/être logique
to keep in touch|rester en contact
to get in touch|prendre contact/contacter
to hang up|raccrocher
to call back/to ring back|rappeler
to text|envoyer un texto/envoyer un SMS
to translate|traduire
to pronounce|prononcer
liar|le menteur
handwriting|l'écriture
to speak up|parler plus fort
to keep a secret|garder un secret
` },
{ name: 'Nombres, quantités & mesures', words: `
number|le nombre/le numéro
digit|le chiffre
dozen|la douzaine
hundred|cent
thousand|mille
billion|le milliard
about ten|une dizaine
hundreds of|des centaines de
thousands of|des milliers de
half|la moitié
third (fraction)|le tiers
quarter|le quart
percentage|le pourcentage
decimal point|la virgule
even (number)|pair
amount|la quantité/le montant
sum|la somme
average|la moyenne
pair|la paire
a couple of|deux ou trois/un ou deux
a few|quelques
several|plusieurs
plenty of|plein de/bien assez de
a lot of/lots of|beaucoup de
most (of)|la plupart (de)
none|aucun
both|les deux
fewer|moins de
twice|deux fois
once|une fois
extra|supplémentaire
handful|la poignée
piece|le morceau
countless|innombrable
roughly/approximately|environ/à peu près
altogether|en tout/au total
how much/how many|combien
rest (remainder)|le reste
width|la largeur
length|la longueur
depth|la profondeur
thickness|l'épaisseur
area (surface)|la superficie/la surface
weighing scales|la balance
minus|moins
to subtract|soustraire
to multiply|multiplier
to divide|diviser
to calculate|calculer
to round (a number)|arrondir
pound (weight)|la livre
half a dozen|une demi-douzaine
times (multiplied by)|fois
` },
{ name: 'Formes, matières & textures', words: `
shape|la forme
circle|le cercle
dot|le point
curve|la courbe
cross|la croix
arrow|la flèche
diamond (shape)|le losange
edge|le bord/l'arête
pattern|le motif
stripe|la rayure
striped|rayé
checked|à carreaux
spotted|à pois/tacheté
pointed|pointu
straight (line)|droit/rectiligne
hollow|creux
material|la matière/le matériau
plastic|le plastique
steel|l'acier
gold|l'or
silver|l'argent (métal)
copper|le cuivre
lead (metal)|le plomb
rust|la rouille
rusty|rouillé
cardboard|le carton
clay|l'argile/la terre glaise
concrete (material)|le béton
marble (stone)|le marbre
wax|la cire
velvet|le velours
linen|le lin
wooden|en bois
silky|soyeux
fluffy|duveteux/moelleux/pelucheux
bumpy|bosselé/cahoteux
slimy|visqueux/gluant
greasy|gras/graisseux
prickly|épineux/qui pique
coarse|rêche
stretchy|extensible/élastique
brittle|cassant/friable
see-through|transparent
waterproof|imperméable/étanche
shiny|brillant
to bend|courber/tordre
curved|courbe/incurvé
spiral|la spirale
porcelain|la porcelaine
plywood|le contreplaqué
lumpy|grumeleux
to crumple|chiffonner/froisser
grainy|granuleux
` },
{ name: 'Études & université', words: `
lecturer|le chargé de cours/le maître de conférences
tutorial|les travaux dirigés/le TD
undergraduate|l'étudiant en licence
graduate|le diplômé/le jeune diplômé
fresher/freshman|l'étudiant de première année
bachelor's degree|la licence
master's degree|le master
PhD/doctorate|le doctorat
thesis|la thèse
dissertation|le mémoire
essay|la dissertation/la rédaction
assignment|le devoir/le travail à rendre
coursework|le contrôle continu
tuition fees|les frais de scolarité/les frais d'inscription
scholarship|la bourse
student loan|le prêt étudiant
enrolment/enrollment|l'inscription
dean|le doyen
hall of residence/dormitory|la résidence universitaire/la cité universitaire
canteen|la cantine/le restaurant universitaire
semester|le semestre
academic year|l'année universitaire
degree course|le cursus
humanities|les lettres/les sciences humaines
handout|le polycopié/le document
textbook|le manuel
plagiarism|le plagiat
oral exam|l'oral/l'examen oral
competitive exam|le concours
graduation|la remise des diplômes
gap year|l'année de césure/l'année sabbatique
exchange student|l'étudiant en échange
lecture hall/lecture theatre|l'amphithéâtre/l'amphi
classmate|le camarade de classe
syllabus|le programme
thesis supervisor|le directeur de thèse/le directeur de recherche
alumni|les anciens élèves/les anciens étudiants
compulsory|obligatoire
optional|facultatif/optionnel
to enrol/to enroll|s'inscrire
to graduate|obtenir son diplôme
to drop out|abandonner ses études/décrocher
to repeat a year|redoubler
to resit/to retake|repasser (un examen)
to skip class|sécher un cours/sécher les cours
to cram|bachoter
to hand in|rendre/remettre
to take notes|prendre des notes
to sit an exam/to take an exam|passer un examen
to learn by heart|apprendre par cœur
to concentrate/to focus|se concentrer
to highlight|surligner
` },
{ name: 'Logement : acheter, louer, déménager', words: `
landlord|le propriétaire/le bailleur
tenant|le locataire
flatshare/house share|la colocation
lease|le bail
security deposit|la caution/le dépôt de garantie
mortgage|le prêt immobilier/le crédit immobilier
for sale|à vendre
viewing (of a property)|la visite
inventory of fixtures|l'état des lieux
notice period|le préavis
service charges|les charges
furnished|meublé
unfurnished|non meublé
furniture|les meubles/le mobilier
removal van/moving van|le camion de déménagement
removal company/movers|l'entreprise de déménagement/les déménageurs
moving box|le carton de déménagement
housewarming party|la pendaison de crémaillère
housing|le logement
accommodation|l'hébergement
social housing|les logements sociaux/le HLM
detached house|la maison individuelle
semi-detached house|la maison jumelée
terraced house/row house|la maison mitoyenne
suburbs|la banlieue
ground floor|le rez-de-chaussée
upstairs|en haut/à l'étage
downstairs|en bas
attic/loft|le grenier/les combles
basement|le sous-sol
hallway|l'entrée/le couloir
landing (stairs)|le palier
front door|la porte d'entrée
doorstep|le pas de la porte/le seuil
letterbox/mailbox|la boîte aux lettres
spare key|le double des clés
air conditioning|la climatisation/la clim
spacious|spacieux
cramped|exigu/à l'étroit
run-down|délabré
brand-new|flambant neuf/tout neuf
to move in|emménager
to move out|quitter son logement/quitter les lieux
to settle in|prendre ses marques/s'acclimater
to unpack|défaire ses valises/déballer
to renovate|rénover
to evict|expulser
to sublet|sous-louer
tenancy agreement/rental agreement|le contrat de location
house-hunting|la recherche de logement
intercom|l'interphone
boiler|la chaudière
to put up for sale|mettre en vente
` },
{ name: 'Pharmacie & soins', words: `
pharmacist|le pharmacien
waiting room|la salle d'attente
check-up|le bilan de santé/le check-up
blood test|la prise de sang/l'analyse de sang
X-ray|la radio/la radiographie
on duty|de garde
remedy|le remède
antibiotic|l'antibiotique
capsule|la gélule
lozenge|la pastille
cough syrup|le sirop contre la toux/le sirop pour la toux
eye drops|le collyre/les gouttes pour les yeux
ointment|la pommade
plaster/Band-Aid|le pansement adhésif/le sparadrap
cotton wool|le coton hydrophile
syringe|la seringue
injection/jab|la piqûre/l'injection
dosage|la posologie/le dosage
patient leaflet|la notice
generic drug|le médicament générique/le générique
over the counter|sans ordonnance/en vente libre
sleeping pill|le somnifère
first-aid kit|la trousse de secours/la trousse à pharmacie
sling|l'écharpe/le bras en écharpe
plaster cast|le plâtre
stitches|les points de suture
splint|l'attelle
ice pack|la poche de glace
hot-water bottle|la bouillotte
antiseptic|l'antiseptique/le désinfectant
pimple/spot|le bouton
cold sore|le bouton de fièvre
cramp|la crampe
heartburn|les brûlures d'estomac
hay fever|le rhume des foins
nausea|la nausée
diarrhoea/diarrhea|la diarrhée
itch|la démangeaison
to prescribe|prescrire
to disinfect|désinfecter
to dress (a wound)|panser
to sprain|se fouler/se faire une entorse
to itch|démanger
to relieve|soulager
to get better|aller mieux
to get worse|empirer/s'aggraver
to feel sick|avoir mal au cœur/avoir la nausée
wart|la verrue
gauze|la gaze
stomach ache|le mal de ventre
drowsy|somnolent
sick note|le certificat médical
nasal spray|le spray nasal
` },
{ name: 'Vacances & plage', words: `
seaside|le bord de mer
seaside resort|la station balnéaire
seafront|le front de mer
shore|le rivage/le bord de l'eau
seashell|le coquillage
pebble|le galet
seaweed|les algues
sandcastle|le château de sable
deckchair|le transat/la chaise longue
parasol/beach umbrella|le parasol
beach towel|la serviette de plage
flip-flops|les tongs
cool box/cooler|la glacière
lilo/air mattress|le matelas pneumatique/le matelas gonflable
rubber ring|la bouée
snorkel|le tuba
goggles|les lunettes de natation/les lunettes de plongée
flippers|les palmes
scuba diving|la plongée sous-marine
pedalo/paddle boat|le pédalo
lighthouse|le phare
pier|la jetée/le ponton
low tide|la marée basse
high tide|la marée haute
sunburn|le coup de soleil
suntan|le bronzage
sunstroke|l'insolation
heatwave|la canicule/la vague de chaleur
holidaymaker/vacationer|le vacancier
package holiday|le voyage organisé/le séjour tout compris
all-inclusive|tout compris/tout inclus
half board|la demi-pension
full board|la pension complète
bed and breakfast/B&B|la chambre d'hôtes
holiday home|la maison de vacances/la résidence secondaire
off-season/low season|la basse saison/hors saison
high season/peak season|la haute saison
summer camp|la colonie de vacances
sandy|de sable/sableux
crystal-clear|cristallin/limpide
to sunbathe|prendre un bain de soleil/bronzer
to drown|se noyer
to float|flotter
to splash|éclabousser
to paddle|patauger/barboter
to unwind|décompresser
to go on holiday|partir en vacances
snorkelling/snorkeling|la randonnée palmée/la plongée avec tuba
holiday rental|la location de vacances
windbreak|le pare-vent/le coupe-vent
beach hut|la cabine de plage
ice lolly/popsicle|l'esquimau/la glace à l'eau
wetsuit|la combinaison de plongée
` },
{ name: 'Montagne & camping', words: `
peak/summit|le sommet/le pic
slope|la pente
mountain pass|le col
waterfall|la cascade/la chute d'eau
stream|le ruisseau
fir tree|le sapin
snowy|enneigé
snowstorm/blizzard|la tempête de neige
mountain hut|le refuge
cable car|le téléphérique
chairlift|le télésiège
ski lift|le remonte-pente/le téléski
ski resort|la station de ski
sledge/sled|la luge
mountaineering|l'alpinisme
hiker|le randonneur
trail|le sentier
signpost|le panneau indicateur
compass|la boussole
hiking boots|les chaussures de randonnée/les chaussures de marche
walking stick|le bâton de marche/la canne
binoculars|les jumelles
blister|l'ampoule
insect repellent|l'antimoustique/le répulsif
sleeping bag|le sac de couchage
sleeping mat|le tapis de sol
camping stove|le réchaud
headlamp/head torch|la lampe frontale
tent peg|la sardine/le piquet
campfire|le feu de camp
penknife/pocket knife|le canif/le couteau de poche
caravan|la caravane
camper van/motorhome|le camping-car
hammock|le hamac
shelter|l'abri
wilderness|la nature sauvage
fresh air|le grand air/l'air frais
outdoors|en plein air/dehors
remote|isolé/reculé
breathtaking|à couper le souffle/époustouflant
uphill|en montée
downhill|en descente
to camp|camper/faire du camping
to pitch a tent|planter la tente/monter la tente
to hike|faire de la randonnée/randonner
to ski|skier/faire du ski
to light a fire|allumer un feu/faire du feu
firewood|le bois de chauffage
Thermos/vacuum flask|le thermos
frostbite|les engelures
altitude sickness|le mal des montagnes
ice axe/ice ax|le piolet
snowshoes|les raquettes à neige
` },
{ name: 'Animaux sauvages & marins', words: `
hedgehog|le hérisson
badger|le blaireau
mole (animal)|la taupe
otter|la loutre
beaver|le castor
wild boar|le sanglier
hare|le lièvre
moose|l'élan/l'orignal
reindeer|le renne
polar bear|l'ours polaire/l'ours blanc
cheetah|le guépard
camel|le chameau
vulture|le vautour
parrot|le perroquet
sparrow|le moineau
swallow (bird)|l'hirondelle
swan|le cygne
penguin|le manchot/le pingouin
ostrich|l'autruche
falcon|le faucon
lizard|le lézard
toad|le crapaud
wasp|la guêpe
ladybird/ladybug|la coccinelle
caterpillar|la chenille
dragonfly|la libellule
moth|le papillon de nuit/la mite
octopus|la pieuvre/le poulpe
jellyfish|la méduse
crab|le crabe
lobster|le homard
starfish|l'étoile de mer
seahorse|l'hippocampe
seal (animal)|le phoque
walrus|le morse
sea urchin|l'oursin
paw|la patte
antlers|les bois (du cerf)
tusk|la défense
fin|la nageoire
shell (turtle, crab)|la carapace
mane|la crinière
burrow|le terrier
herd|le troupeau
pack (of wolves)|la meute
prey|la proie
predator|le prédateur
to howl|hurler
raccoon|le raton laveur
squid|le calmar/le calamar
eel|l'anguille
peacock|le paon
to hibernate|hiberner
` },
{ name: 'Fêtes & célébrations', words: `
celebration|la célébration/les festivités
Christmas|Noël
Christmas Eve|la veille de Noël/le réveillon de Noël
Christmas tree|le sapin de Noël
Father Christmas/Santa Claus|le père Noël
New Year's Eve|la Saint-Sylvestre/le réveillon du Nouvel An
New Year's Day|le jour de l'An
Easter|Pâques
Valentine's Day|la Saint-Valentin
bank holiday/public holiday|le jour férié
wedding|le mariage
bride|la mariée
groom/bridegroom|le marié
best man|le témoin du marié
bridesmaid|la demoiselle d'honneur
honeymoon|la lune de miel/le voyage de noces
wedding ring|l'alliance
christening/baptism|le baptême
hen party/bachelorette party|l'enterrement de vie de jeune fille
stag party/bachelor party|l'enterrement de vie de garçon
fancy-dress party/costume party|la soirée déguisée/la fête costumée
costume|le déguisement/le costume
feast|le festin/le banquet
fireworks|le feu d'artifice
bonfire|le feu de joie
parade|le défilé
balloon|le ballon de baudruche/la baudruche
fairy lights|la guirlande lumineuse/les guirlandes lumineuses
present/gift|le cadeau
wrapping paper|le papier cadeau
greeting card|la carte de vœux
best wishes|meilleurs vœux
host (of a party)|l'hôte/l'organisateur
custom|la coutume
reunion|les retrouvailles
hangover|la gueule de bois
festive|festif/de fête
to celebrate|fêter/célébrer
to throw a party|organiser une fête/faire une fête
to congratulate|féliciter
to dress up|se déguiser
to raise a glass/to make a toast|porter un toast/trinquer
congratulations|félicitations
happy birthday|joyeux anniversaire
Merry Christmas|joyeux Noël
Happy New Year|bonne année
Easter egg|l'œuf de Pâques
Mother's Day|la fête des Mères
wedding dress|la robe de mariée
April Fools' Day|le premier avril/le 1er avril
streamer|le serpentin
to blow out (candles)|souffler les bougies
to propose (marriage)|demander en mariage
` },
{ name: 'Verbes de mouvement', words: `
to crouch/to squat|s'accroupir
to crawl|ramper/marcher à quatre pattes
to roll|rouler
to slide|glisser
to slip|déraper/glisser
to bounce|rebondir
to swing|se balancer
to spin|tournoyer/tourner sur soi-même
to leap|bondir
to hop|sauter à cloche-pied
to skip (jump)|sautiller
to trip|trébucher
to fall over|tomber par terre/se renverser
to sink|couler/sombrer
to drift|dériver
to fly|voler/prendre l'avion
to set off|se mettre en route/se mettre en chemin
to head for|se diriger vers
to approach|s'approcher de/approcher
to enter|entrer (dans)
to go through|traverser/passer par
to go past|passer devant
to turn around|se retourner
to turn back|faire demi-tour/rebrousser chemin
to go round|faire le tour de
to run away|se sauver/s'enfuir
to rush|se précipiter
to dash|foncer/filer
to sneak|se faufiler
to step back|reculer
to move forward|avancer
to move away|s'éloigner
to go away|s'en aller
to get around|se déplacer/circuler
to bump into (something)|heurter/rentrer dans
to drag|traîner
to shove|bousculer/pousser brutalement
to shiver|frissonner/grelotter
to tremble|trembler
to wriggle|se tortiller
to lower|baisser/abaisser
to raise|lever
to go up|monter
to go down|descendre
to scatter|se disperser/éparpiller
to slip away|s'éclipser/filer en douce
to tumble|dégringoler/culbuter
to wobble|vaciller/osciller
to swerve|faire une embardée
to glide|planer
to rise|s'élever
to come along|venir aussi/accompagner
to dodge|esquiver
` },
{ name: 'Verbes de perception & de pensée', words: `
sense of sight|la vue
sense of hearing|l'ouïe
sense of smell|l'odorat
sense of touch|le toucher
sense of taste|le goût
thought|la pensée
to watch (TV, a film)|regarder
to observe|observer
to spot|repérer
to catch sight of|apercevoir
to perceive|percevoir
to distinguish|distinguer
to sense|pressentir/sentir
to recognise/to recognize|reconnaître
to overhear|entendre par hasard/surprendre
to hear about|entendre parler de
to eavesdrop|écouter aux portes/écouter en cachette
to sniff|renifler
to stink|puer/sentir mauvais
to sound (seem)|avoir l'air
to feel like|avoir envie de
to believe|croire
to daydream|rêvasser
to reflect|réfléchir
to pay attention|faire attention/prêter attention
to confuse|embrouiller/troubler
to mix up|confondre/mélanger
to mistake (for)|prendre pour/confondre avec
to misunderstand|mal comprendre/mal interpréter
to judge|juger
to solve|résoudre
to predict|prédire
to hesitate|hésiter
to make up one's mind|se décider/prendre une décision
to change one's mind|changer d'avis
to ignore|ne pas tenir compte de/ignorer
to distrust|se méfier de
to suspect|soupçonner/se douter de
to deduce|déduire
to appear|apparaître
to picture|se représenter/s'imaginer
to bear in mind|garder à l'esprit
to occur to|venir à l'esprit
to keep an eye on|surveiller/garder un œil sur
to grasp|saisir
to be right|avoir raison
to be wrong|avoir tort
to care (about)|se soucier de/tenir à
to matter|importer/avoir de l'importance
idea|l'idée
to ponder|méditer/réfléchir longuement
to taste of|avoir un goût de
to smell of|sentir/avoir une odeur de
` },
{ name: 'Expressions du quotidien', words: `
excuse me|excusez-moi/excuse-moi
you're welcome|de rien/il n'y a pas de quoi/je vous en prie
after you|après vous/après toi
here you are|voilà/tenez/tiens
help yourself|sers-toi/servez-vous
make yourself at home|fais comme chez toi/faites comme chez vous
bless you|à tes souhaits/à vos souhaits
nice to meet you|enchanté/ravi de vous rencontrer
how's it going|comment ça va/ça va
what's up|quoi de neuf/qu'est-ce qui se passe
so-so|comme ci comme ça/bof
long time no see|ça fait longtemps
see you soon|à bientôt
see you later|à plus tard/à tout à l'heure
take care|prends soin de toi/fais attention à toi
have a nice day|bonne journée
good luck|bonne chance
get well soon|bon rétablissement/remets-toi vite
same to you|pareillement/à toi aussi/à vous aussi
of course|bien sûr
not at all|pas du tout
me neither|moi non plus
that's right|c'est ça/c'est exact
fair enough|c'est juste/d'accord
it's a deal|marché conclu/ça marche
I don't mind|ça ne me dérange pas/je veux bien
I don't care|je m'en fiche/ça m'est égal
I have no idea|je n'en ai aucune idée/aucune idée
what a pity/what a shame|quel dommage/c'est dommage
too bad|tant pis
no wonder|pas étonnant/ce n'est pas étonnant
what's the matter|qu'est-ce qui ne va pas/qu'est-ce qu'il y a
don't worry|ne t'inquiète pas/ne vous inquiétez pas
just kidding|je plaisante/je rigole
are you serious|tu es sérieux/sans blague
watch out/look out|attention/fais gaffe
hurry up|dépêche-toi/grouille-toi
hang on a minute|attends une minute/une seconde
let's go|allons-y/on y va
take your time|prends ton temps/prenez votre temps
let me know|tiens-moi au courant/dis-moi
it's not worth it|ça n'en vaut pas la peine/ce n'est pas la peine
it's none of your business|ça ne te regarde pas/ce ne sont pas tes affaires
just in case|au cas où
right away|tout de suite/immédiatement
so far|jusqu'ici/jusqu'à présent
from time to time|de temps en temps
as soon as possible|dès que possible/le plus tôt possible
keep the change|gardez la monnaie
to be fed up|en avoir marre/en avoir assez
so much the better|tant mieux
sorry to bother you|désolé de vous déranger
have a good trip|bon voyage
` },
{ name: 'Le bureau & les réunions', words: `
agenda item|le point à l'ordre du jour
to chair (a meeting)|présider
chairperson|le président de séance
minutes (of a meeting)|le compte rendu/le procès-verbal
any other business|les questions diverses
conference call|la conférence téléphonique
meeting room|la salle de réunion
boardroom|la salle du conseil
board of directors|le conseil d'administration
executive (person)|le cadre supérieur
team leader|le chef d'équipe
deputy (assistant)|l'adjoint
intern|le stagiaire
open-plan office|l'open space/le bureau paysager
workstation|le poste de travail
sticky note|le post-it/le pense-bête
filing cabinet|le classeur à tiroirs/le meuble de classement
whiteboard|le tableau blanc
spreadsheet|le tableur/la feuille de calcul
memo|la note de service
notice board/bulletin board|le panneau d'affichage
business card|la carte de visite
stationery|les fournitures de bureau
to brainstorm|faire un remue-méninges/faire un brainstorming
to reschedule|reprogrammer/décaler
to submit|soumettre/remettre
to follow up|assurer le suivi/relancer
to forward (an email)|transférer
to file (documents)|classer
feedback|le retour/les retours
performance review|l'entretien annuel/l'évaluation
milestone|l'étape clé/le jalon
job title|l'intitulé de poste
job description|la fiche de poste
paperwork|la paperasse/les formalités
business trip|le voyage d'affaires/le déplacement professionnel
expense report|la note de frais
working from home|le télétravail
annual leave|les congés payés
payslip/pay stub|la fiche de paie/le bulletin de salaire
coffee break|la pause-café
to sum up|résumer/récapituler
trial period|la période d'essai
trade union|le syndicat
to adjourn (a meeting)|lever la séance/suspendre la séance
line manager|le supérieur hiérarchique/le N+1
headhunter|le chasseur de têtes
to cc (an email)|mettre en copie
hole punch|la perforatrice
ring binder|le classeur
show of hands|le vote à main levée
to take the floor|prendre la parole
flip chart|le paperboard/le tableau de conférence
` },
{ name: 'Économie & finance', words: `
boom (economic)|l'essor/le boom
downturn|le ralentissement/le repli
stock market/stock exchange|la Bourse
share (finance)|l'action
shareholder|l'actionnaire
bond (finance)|l'obligation
interest rate|le taux d'intérêt
interest (on money)|les intérêts
GDP|le PIB
income|le revenu/les revenus
revenue|les recettes
turnover|le chiffre d'affaires
expenditure/spending|les dépenses
purchasing power|le pouvoir d'achat
cost of living|le coût de la vie
standard of living|le niveau de vie
wealth|la richesse/la fortune
assets|les actifs/les biens
funding|le financement
bankruptcy|la faillite
to go bankrupt|faire faillite
balance sheet|le bilan
accounting/accountancy|la comptabilité
fee|les frais/les honoraires
bank transfer|le virement
direct debit|le prélèvement automatique
overdraft|le découvert
cash machine/ATM|le distributeur de billets/le DAB
bank statement|le relevé de compte/le relevé bancaire
tax return|la déclaration d'impôts
VAT|la TVA
subsidy|la subvention
pension|la pension/la pension de retraite
benefits (social)|les allocations/les prestations sociales
supply and demand|l'offre et la demande
market economy|l'économie de marché
globalisation/globalization|la mondialisation
competition (business)|la concurrence
to soar|monter en flèche/s'envoler
to plummet|chuter/s'effondrer
broker|le courtier
tax haven|le paradis fiscal
bailout|le renflouement/le plan de sauvetage
to repay/to pay back|rembourser
instalment/installment|la mensualité/le versement
wealthy|aisé/fortuné
taxpayer|le contribuable
tax evasion|la fraude fiscale/l'évasion fiscale
to break even|atteindre le seuil de rentabilité/rentrer dans ses frais
profitable|rentable
shortage|la pénurie
creditor|le créancier
surplus|l'excédent
` },
{ name: 'Droit & justice', words: `
legal (relating to law)|juridique
unlawful|illicite/illégal
criminal law|le droit pénal
civil law|le droit civil
lawsuit|l'action en justice/la procédure judiciaire
case (legal)|l'affaire
to sue|poursuivre en justice/attaquer en justice
plaintiff/claimant|le plaignant
defendant|le prévenu/l'accusé
prosecutor|le procureur
the prosecution|l'accusation/le ministère public
juror|le juré
to sentence|condamner
to convict|déclarer coupable/reconnaître coupable
to acquit|acquitter
to appeal|faire appel
hearing|l'audience
testimony|le témoignage
to testify|témoigner
oath|le serment
perjury|le faux témoignage/le parjure
bail|la caution/la liberté sous caution
police custody|la garde à vue
parole|la libération conditionnelle
community service|les travaux d'intérêt général
life sentence|la réclusion à perpétuité/la perpétuité
death penalty|la peine de mort
legal aid|l'aide juridictionnelle
damages|les dommages et intérêts
out-of-court settlement|l'accord à l'amiable/le règlement à l'amiable
ruling|la décision de justice
judgement/judgment|le jugement
breach of contract|la rupture de contrat/la violation de contrat
will (testament)|le testament
inheritance|l'héritage/la succession
heir|l'héritier
offence/offense|l'infraction/le délit
criminal record|le casier judiciaire
courtroom|la salle d'audience
dock (in court)|le banc des accusés
to plead guilty|plaider coupable
to repeal|abroger
to break the law|enfreindre la loi
law-abiding|respectueux des lois
loophole|la faille juridique/le vide juridique
copyright|le droit d'auteur
patent|le brevet
trademark|la marque déposée
to pardon|gracier
bailiff|l'huissier
to press charges|porter plainte
to prosecute|engager des poursuites contre
summons|l'assignation/la citation à comparaître
` },
{ name: 'Politique & institutions', words: `
head of state|le chef d'État
prime minister|le Premier ministre
MP/member of parliament|le député
constituency|la circonscription
ballot|le scrutin/le vote
ballot box|l'urne
polling station|le bureau de vote
opinion poll|le sondage
turnout|la participation/le taux de participation
election campaign|la campagne électorale
to run for (office)|se présenter/être candidat
left-wing|de gauche
right-wing|de droite
far right|l'extrême droite
far left|l'extrême gauche
policy (course of action)|la politique/la ligne politique
politician|l'homme politique/la femme politique/le politicien
state (nation)|l'État
embassy|l'ambassade
ambassador|l'ambassadeur
treaty|le traité
foreign affairs|les affaires étrangères
Ministry of the Interior/Home Office|le ministère de l'Intérieur
cabinet (government)|le conseil des ministres
spokesperson/spokesman|le porte-parole
term of office|le mandat
town council|le conseil municipal
councillor/councilor|le conseiller municipal
pressure group|le groupe de pression/le lobby
activist|le militant
demonstrator|le manifestant
to campaign|faire campagne/militer
to legislate|légiférer
to appoint|nommer
to impeach|destituer
to veto|opposer son veto à
NGO|l'ONG
freedom of speech|la liberté d'expression
to overthrow|renverser
manifesto|le programme électoral
pledge|l'engagement/la promesse
to abstain|s'abstenir
landslide victory|la victoire écrasante/le raz-de-marée électoral
second round/runoff|le second tour
asylum seeker|le demandeur d'asile
secularism|la laïcité
draft bill|le projet de loi
ruling party|le parti au pouvoir
to canvass|faire du porte-à-porte
rally (political)|le meeting/le rassemblement
coup|le coup d'État
to step down|quitter ses fonctions/se retirer
local authority|la collectivité locale/la collectivité territoriale
` },
{ name: 'Médias & information', words: `
newsreader/news anchor|le présentateur du journal/le présentateur
column (newspaper)|la chronique/la rubrique
columnist|le chroniqueur/l'éditorialiste
front page|la une/la première page
daily (newspaper)|le quotidien
weekly (magazine)|l'hebdomadaire
tabloid|le journal à sensation/le tabloïd
subscription|l'abonnement
circulation (newspaper)|le tirage
readership|le lectorat
viewer|le téléspectateur
listener|l'auditeur
ratings|l'audimat/les taux d'audience
prime time|les heures de grande écoute/le prime time
live (broadcast)|en direct
news bulletin|le bulletin d'informations/le flash info
breaking news|les dernières nouvelles/l'information de dernière minute
current affairs|l'actualité
coverage|la couverture médiatique
press conference|la conférence de presse
press release|le communiqué de presse
investigative journalism|le journalisme d'investigation
fake news|les fausses informations/l'infox
censorship|la censure
satellite dish|l'antenne parabolique
weather forecast|les prévisions météo
caption|la légende
news agency|l'agence de presse
to report (news)|faire un reportage/rendre compte de
to broadcast|diffuser/retransmettre
newsstand|le kiosque à journaux
special correspondent|l'envoyé spécial
talk show|le talk-show/l'émission-débat
reality TV|la téléréalité
game show/quiz show|le jeu télévisé
commercial (TV)|le spot publicitaire
newsroom|la salle de rédaction/la rédaction
editor-in-chief|le rédacteur en chef
to leak|faire fuiter
whistleblower|le lanceur d'alerte
bias|le parti pris/la partialité
biased|partial/tendancieux
rerun/repeat|la rediffusion
to channel-hop|zapper
obituary|la nécrologie/la rubrique nécrologique
classified ads|les petites annonces
letters to the editor|le courrier des lecteurs
hoax|le canular
monthly (magazine)|le mensuel
misinformation|la désinformation
press review|la revue de presse
gossip column|la rubrique people
TV guide|le programme télé
` },
{ name: 'Internet & réseaux sociaux', words: `
social media|les réseaux sociaux
profile picture|la photo de profil
post (online)|la publication/le post
to post (online)|poster/publier en ligne
follower|l'abonné/le follower
to unfollow|se désabonner/ne plus suivre
to block (a user)|bloquer
to tag (in a photo)|identifier/taguer
feed/newsfeed|le fil d'actualité
influencer|l'influenceur
content creator|le créateur de contenu
to go viral|devenir viral/faire le buzz
cyberbullying|le cyberharcèlement
privacy|la vie privée/la confidentialité
phishing|l'hameçonnage
hacker|le pirate informatique/le hacker
to hack|pirater
browser|le navigateur
home page|la page d'accueil
bookmark (browser)|le favori/le signet
tab (browser)|l'onglet
pop-up|la fenêtre pop-up/la fenêtre surgissante
to browse|naviguer/surfer
to scroll|faire défiler
to swipe|balayer/faire glisser
to stream (a film)|regarder en streaming
inbox|la boîte de réception
attachment|la pièce jointe
direct message/DM|le message privé
group chat|la discussion de groupe/le groupe de discussion
video call|l'appel vidéo
broadband|le haut débit
hotspot|le point d'accès/le point d'accès wifi
bandwidth|la bande passante
cloud storage|le stockage en ligne/le stockage dans le cloud
to refresh (a page)|actualiser/rafraîchir
screen time|le temps d'écran
fake account|le faux compte
identity theft|l'usurpation d'identité
online shopping|les achats en ligne
search bar|la barre de recherche
login details|les identifiants
to sign up|s'inscrire/créer un compte
like (on social media)|le j'aime/le like
comment (online)|le commentaire
to mute|couper le son/mettre en sourdine
trending|en tendance/tendance
clickbait|le piège à clics/l'appât à clics
data protection|la protection des données
internet service provider|le fournisseur d'accès à internet/le FAI
touchscreen|l'écran tactile
digital|numérique
web address|l'adresse web/l'adresse internet
` },
{ name: 'Biologie & chimie', words: `
chemist (scientist)|le chimiste
organism|l'organisme
bacterium/bacteria|la bactérie/les bactéries
gene|le gène
DNA|l'ADN
heredity|l'hérédité
molecule|la molécule
compound (chemistry)|le composé
mixture|le mélange
acid|l'acide
catalyst|le catalyseur
nitrogen|l'azote
carbon dioxide|le dioxyde de carbone/le gaz carbonique
periodic table|le tableau périodique
test tube|l'éprouvette/le tube à essai
sample|l'échantillon
hypothesis|l'hypothèse
to dissolve|dissoudre
to evaporate|s'évaporer
food chain|la chaîne alimentaire
mammal|le mammifère
nucleus|le noyau
boiling point|le point d'ébullition
freezing point|le point de congélation
poisonous|toxique/vénéneux
chemical (noun)|le produit chimique
flask|la fiole/le flacon
beaker|le bécher
Bunsen burner|le bec Bunsen
embryo|l'embryon
to reproduce|se reproduire
offspring|la progéniture/la descendance
genetic engineering|le génie génétique
vertebrate|le vertébré
lifespan|la durée de vie
to oxidise/to oxidize|s'oxyder
sulphur/sulfur|le soufre
to dilute|diluer
lab coat|la blouse
safety goggles|les lunettes de protection
antibody|l'anticorps
living being|l'être vivant
to evolve|évoluer
extinct|disparu/éteint
to germinate|germer
flammable|inflammable
odourless/odorless|inodore
oxygen|l'oxygène
hydrogen|l'hydrogène
carbon|le carbone
petri dish|la boîte de Petri
invertebrate|l'invertébré
chlorine|le chlore
` },
{ name: 'Anatomie', words: `
organ|l'organe
skeleton|le squelette
skull|le crâne
spine/backbone|la colonne vertébrale
vertebra|la vertèbre
ribcage|la cage thoracique
pelvis|le bassin
collarbone|la clavicule
shoulder blade|l'omoplate
thighbone/femur|le fémur
kneecap|la rotule
joint (anatomy)|l'articulation
bone marrow|la moelle osseuse
vein|la veine
artery|l'artère
blood vessel|le vaisseau sanguin
nerve|le nerf
nervous system|le système nerveux
spinal cord|la moelle épinière
liver|le foie
kidney|le rein
spleen|la rate
gallbladder|la vésicule biliaire
bladder|la vessie
small intestine|l'intestin grêle
large intestine|le gros intestin
oesophagus/esophagus|l'œsophage
windpipe|la trachée
vocal cords|les cordes vocales
womb|l'utérus
ovary|l'ovaire
gland|la glande
digestive system|l'appareil digestif/le système digestif
immune system|le système immunitaire
eardrum|le tympan
eyeball|le globe oculaire
eye socket|l'orbite
tonsils|les amygdales
palate|le palais
limb|le membre
torso|le torse/le tronc
breastbone|le sternum
red blood cell|le globule rouge
white blood cell|le globule blanc
lymph node|le ganglion lymphatique/le ganglion
Adam's apple|la pomme d'Adam
groin|l'aine
tailbone|le coccyx
shinbone|le tibia
umbilical cord|le cordon ombilical
lens (of the eye)|le cristallin
bloodstream|la circulation sanguine
` },
{ name: 'Géographie & reliefs', words: `
equator|l'équateur
mountain range|la chaîne de montagnes/le massif
foothills|les contreforts/les piémonts
plain|la plaine
marsh/swamp|le marais/le marécage
wetland|la zone humide
estuary|l'estuaire
tributary|l'affluent
river mouth|l'embouchure
river basin|le bassin fluvial/le bassin versant
ravine|le ravin
peninsula|la péninsule/la presqu'île
cape (headland)|le cap
strait|le détroit
archipelago|l'archipel
reef|le récif
cove|la crique/l'anse
rainforest|la forêt tropicale/la forêt équatoriale
moor/moorland|la lande
bog|la tourbière
ridge|la crête/l'arête
highlands|les hautes terres
lowlands|les basses terres
landlocked|enclavé/sans accès à la mer
mountainous|montagneux
hilly|vallonné
barren|aride/stérile
coastal|côtier/littoral
inland|à l'intérieur des terres
upstream|en amont
downstream|en aval
sea level|le niveau de la mer
riverbank|la rive/la berge
waterway|la voie navigable
gulf|le golfe
hinterland|l'arrière-pays
to erode|éroder/ronger
fault (geology)|la faille
hot spring|la source chaude/la source thermale
contour line|la courbe de niveau
cardinal points|les points cardinaux
time zone|le fuseau horaire
overseas|outre-mer/d'outre-mer
mainland|le continent/la terre ferme
islet|l'îlot
landform|le relief/la forme de relief
ice cap|la calotte glaciaire
meander|le méandre
sandbank|le banc de sable
hemisphere|l'hémisphère
hillside|le flanc de colline/le coteau
headland|le promontoire
watershed|la ligne de partage des eaux
` },
{ name: 'Agriculture & production alimentaire', words: `
crop|la culture
harvest|la récolte/la moisson
yield (crop)|le rendement
plough/plow|la charrue
to plough/to plow|labourer
combine harvester|la moissonneuse-batteuse
barn|la grange
cowshed|l'étable
stable (for horses)|l'écurie
pigsty|la porcherie
livestock|le cheptel/les animaux d'élevage
cattle|le bétail/les bovins
pasture|le pâturage/la pâture
manure|le fumier
hay|le foin
bale (of hay)|la botte de foin
wheat|le blé
barley|l'orge
oats|l'avoine
rapeseed|le colza
sugar beet|la betterave sucrière
sugar cane|la canne à sucre
organic farming|l'agriculture biologique
GMO|l'OGM
dairy farm|la ferme laitière/l'exploitation laitière
poultry|la volaille
slaughterhouse|l'abattoir
livestock farming|l'élevage
to graze|paître/brouter
to milk|traire
food industry|l'industrie agroalimentaire/l'agroalimentaire
crop rotation|la rotation des cultures
fallow|en jachère
scarecrow|l'épouvantail
pitchfork|la fourche
farmland|les terres agricoles
farmworker/farmhand|l'ouvrier agricole
fish farming|la pisciculture
beekeeping|l'apiculture
beehive|la ruche
intensive farming|l'agriculture intensive
free-range|élevé en plein air/fermier
countryside|la campagne
pest (for crops)|le ravageur/le nuisible
local produce|les produits locaux/les produits du terroir
short supply chain|le circuit court
rye|le seigle
mill|le moulin
fodder|le fourrage
henhouse|le poulailler
factory farming|l'élevage industriel
rural exodus|l'exode rural
ewe|la brebis
` },
{ name: 'Industrie & énergie', words: `
power station/power plant|la centrale électrique
refinery|la raffinerie
pipeline|l'oléoduc/le gazoduc/le pipeline
oil rig|la plateforme pétrolière
crude oil|le pétrole brut
oil field|le gisement de pétrole/le champ pétrolifère
drilling|le forage
coalfield|le bassin houiller
cast iron|la fonte
iron ore|le minerai de fer
steelworks|l'aciérie
iron and steel industry|la sidérurgie
assembly line|la chaîne de montage
mass production|la production en série/la production de masse
warehouse|l'entrepôt
machinery|les machines/le matériel
raw materials|les matières premières
manufacturing|la fabrication/l'industrie manufacturière
manufacturer|le fabricant
blast furnace|le haut fourneau
foundry|la fonderie
shipyard|le chantier naval
dam|le barrage
hydropower|l'hydroélectricité/l'énergie hydraulique
power grid|le réseau électrique
current (electric)|le courant
voltage|la tension
power cut/power outage|la coupure de courant/la panne de courant
biofuel|le biocarburant
geothermal energy|la géothermie
fossil fuel|le combustible fossile/l'énergie fossile
shale gas|le gaz de schiste
energy efficiency|l'efficacité énergétique
conveyor belt|le tapis roulant/le convoyeur
forklift truck|le chariot élévateur
smokestack|la cheminée d'usine
industrial estate/industrial park|la zone industrielle
heavy industry|l'industrie lourde
wind farm|le parc éolien
solar farm|la centrale solaire/le parc solaire
alloy|l'alliage
workforce|la main-d'œuvre
subcontractor|le sous-traitant
offshoring|la délocalisation
power line|la ligne électrique
energy-saving|économe en énergie
to power|alimenter/faire fonctionner
barrel (of oil)|le baril
mining|l'exploitation minière
generator|le groupe électrogène/le générateur
electricity meter|le compteur électrique
pylon|le pylône
energy consumption|la consommation d'énergie
` },
{ name: 'Architecture & urbanisme', words: `
pillar|le pilier/la colonne
arch|l'arc/l'arche
vault (ceiling)|la voûte
dome|le dôme/la coupole
beam|la poutre
spire|la flèche
skyscraper|le gratte-ciel
courtyard|la cour
landmark|le monument emblématique/le point de repère
urban planning/town planning|l'urbanisme
outskirts|la périphérie/les abords
city centre/downtown|le centre-ville
slum|le bidonville/le taudis
housing estate|le lotissement/la cité
high-rise|la tour d'habitation/l'immeuble de grande hauteur
green space|l'espace vert
pedestrian zone|la zone piétonne
cycle lane/bike lane|la piste cyclable
alley/alleyway|la ruelle
block (of buildings)|le pâté de maisons
urban sprawl|l'étalement urbain
gentrification|l'embourgeoisement/la gentrification
blueprint|le plan d'architecte
scale model|la maquette
to design|concevoir
to demolish|démolir
listed building|le monument classé/le bâtiment classé
heritage|le patrimoine
skyline|la ligne d'horizon/la silhouette de la ville
cornerstone|la pierre angulaire
stained glass window|le vitrail
gargoyle|la gargouille
nave|la nef
cloister|le cloître
bell tower|le clocher
flying buttress|l'arc-boutant
limestone|le calcaire
sandstone|le grès
half-timbered|à colombages
lamppost/streetlight|le lampadaire/le réverbère
ring road|le périphérique/la rocade
underpass|le passage souterrain
footbridge|la passerelle
built-up area|l'agglomération
amenities|les équipements/les commodités
urban renewal|la rénovation urbaine
derelict|délabré/à l'abandon
wasteland|le terrain vague/la friche
keystone|la clé de voûte
porch|le porche
urban planner|l'urbaniste
residential area|la zone résidentielle
suburban|de banlieue/périurbain
` },
{ name: 'Musique & danse', words: `
choir|la chorale/le chœur
conductor (orchestra)|le chef d'orchestre
composer|le compositeur
sheet music|la partition
tune|l'air/la mélodie
beat (music)|le rythme/la pulsation
scale (music)|la gamme
verse (of a song)|le couplet
chorus (of a song)|le refrain
duet|le duo
bow (for a violin)|l'archet
cello|le violoncelle
double bass|la contrebasse
bass guitar|la basse
bagpipes|la cornemuse
brass (instruments)|les cuivres
drummer|le batteur
lead singer|le chanteur principal
dancer|le danseur/la danseuse
waltz|la valse
tap dance|les claquettes
ballroom dancing|la danse de salon
step (dance)|le pas
dance floor|la piste de danse
to tune (an instrument)|accorder
out of tune|désaccordé
to hum|fredonner
to whistle|siffler
to strum|gratter
live music|la musique live/la musique en direct
record label|la maison de disques
track (song)|le morceau/la piste/le titre
hit (song)|le tube
charts|le hit-parade/le classement
tour (concert)|la tournée
venue|la salle de concert/la salle de spectacle
folk music|la musique traditionnelle/la musique folk
encore|le rappel/le bis
amplifier|l'ampli/l'amplificateur
soundcheck|la balance
lyricist|le parolier
songwriter|l'auteur-compositeur
backing vocals|les chœurs
treble clef|la clé de sol
leotard|le justaucorps
folk dance|la danse folklorique
to sway|se balancer
to tap one's foot|taper du pied
record (vinyl)|le disque/le vinyle
recorder (instrument)|la flûte à bec
quartet|le quatuor
music stand|le pupitre
tuning fork|le diapason
` },
{ name: 'Cinéma & littérature', words: `
screenplay|le scénario
screenwriter|le scénariste
cast (of a film)|la distribution
leading role|le rôle principal/le premier rôle
supporting role|le second rôle
soundtrack|la bande originale/la bande-son
subtitles|les sous-titres
dubbing|le doublage
trailer (film)|la bande-annonce
sequel|la suite
blockbuster|le film à succès/le blockbuster
short film|le court métrage
feature film|le long métrage
award|la récompense/la distinction
shooting (of a film)|le tournage
to star (in a film)|tenir le rôle principal/être la vedette
film set|le plateau de tournage
close-up|le gros plan
cliffhanger|la fin à suspense
plot twist|le rebondissement/le coup de théâtre
ending|le dénouement/la fin
paperback|le livre de poche
hardback|le livre relié
bestseller|le best-seller/le succès de librairie
short story|la nouvelle
playwright|le dramaturge
villain|le méchant
novelist|le romancier
stanza|la strophe
fairy tale|le conte de fées
draft (text)|le brouillon/l'ébauche
to publish|publier
quotation/quote|la citation
excerpt/extract|l'extrait
table of contents|la table des matières
page-turner|le livre captivant
bookworm|le rat de bibliothèque
pen name|le nom de plume/le pseudonyme
setting (of a story)|le cadre
moral (of a story)|la morale
storyline|la trame/le fil de l'histoire
publishing house|la maison d'édition
screening|la projection
film buff|le cinéphile
silent film|le film muet
original version|la version originale/la VO
credits (film)|le générique
detective novel|le roman policier/le polar
memoirs|les mémoires
ghostwriter|le prête-plume
red carpet|le tapis rouge
spoiler|le divulgâcheur/le spoiler
preface/foreword|la préface
` },
{ name: 'Verbes de communication & d’opinion', words: `
to state|déclarer/énoncer
to announce|annoncer
to convey|transmettre/communiquer
to hint|faire allusion/laisser entendre
to stress (a point)|mettre l'accent sur
to clarify|clarifier/éclaircir
to outline|esquisser/exposer dans les grandes lignes
to remark|observer/faire une remarque
to retort|rétorquer/répliquer
to object|objecter/soulever une objection
to criticise/to criticize|critiquer
to praise|faire l'éloge de/encenser
to advise|conseiller
to urge|exhorter/presser/inciter
to deter|dissuader
to question (doubt)|remettre en question/mettre en doute
to challenge (an idea)|contester/remettre en cause
to oppose|s'opposer à
to mock|se moquer de
to swear (curse)|jurer/dire des gros mots
to beg|supplier
to plead|implorer
to inquire/to enquire|se renseigner
to quote|citer
to voice (an opinion)|exprimer/formuler
to reckon|estimer que/trouver que
to scold|gronder/réprimander
to disclose|divulguer/dévoiler
to grumble|râler/ronchonner
to whine|pleurnicher/geindre
to lecture (sb)|faire la morale à/sermonner
to address (sb)|s'adresser à
to advocate|prôner/préconiser
to endorse|appuyer/cautionner
to favour/to favor|privilégier/être favorable à
to dismiss (an idea)|écarter/rejeter
to put forward|avancer/émettre
to stand up for|défendre/prendre la défense de
to speak out|prendre position/s'exprimer publiquement
to take sides|prendre parti
to vouch for|se porter garant de
to elaborate|approfondir/entrer dans les détails
to specify|préciser/spécifier
to compliment|faire un compliment/complimenter
to contradict|contredire
to denounce|dénoncer
to disapprove|désapprouver
to retract|se rétracter
to accuse|accuser
to side with|se ranger du côté de
to rephrase|reformuler
to debate|débattre
to insult|insulter
` },
{ name: 'Sentiments nuancés', words: `
wistful|mélancolique/rêveur
bittersweet|doux-amer
uneasy|mal à l'aise
apprehensive|appréhensif/craintif
relieved|soulagé
puzzled|perplexe/intrigué
bewildered|déconcerté/désorienté
to resent|en vouloir à/ne pas supporter
resentment|le ressentiment/la rancœur
annoyed|agacé/énervé
restless|agité/fébrile
smug|suffisant/content de soi
sheepish|penaud
homesick|qui a le mal du pays
moved (emotionally)|ému/touché
offended|vexé/offensé
hurt (feelings)|blessé/peiné
guilt|la culpabilité
remorse|le remords
sorrow|le chagrin/la peine
bitterness|l'amertume
contempt|le mépris/le dédain
to despise|mépriser
awe|l'émerveillement/l'admiration mêlée de crainte
dismay|la consternation/le désarroi
self-conscious|complexé
to sulk|bouder
fed up|qui en a marre/excédé
weary|las/lassé
dejected|abattu/démoralisé
hopeful|plein d'espoir
wary|méfiant/sur ses gardes
tenderness|la tendresse
fond of|attaché à/qui affectionne
on edge|à cran/nerveux
carefree|insouciant
fulfilled|épanoui/comblé
jaded|blasé/désabusé
smitten|épris/sous le charme
to cherish|chérir/tenir à
to dread|redouter/appréhender
to brood|ruminer/broyer du noir
mixed feelings|les sentiments mitigés
loneliness|la solitude
self-pity|l'apitoiement sur soi-même/l'apitoiement sur son sort
to comfort|réconforter/consoler
heartfelt|sincère/qui vient du cœur
half-hearted|sans enthousiasme/tiède
taken aback|décontenancé/interloqué
to long for|désirer ardemment/se languir de
to pity|plaindre/avoir pitié de
disillusioned|désenchanté/désillusionné
misgivings|les doutes/les appréhensions
` },
{ name: 'Relations & conflits', words: `
trust|la confiance
mistrust/distrust|la méfiance/la défiance
loyalty|la loyauté/la fidélité
faithful|fidèle
unfaithful|infidèle
betrayal|la trahison
to betray|trahir
grudge|la rancune
quarrel|la querelle
compromise|le compromis
forgiveness|le pardon
to cheat on|être infidèle à/tromper
affair (romance)|la liaison/l'aventure
confidant|le confident
to bully|harceler/malmener
bullying|le harcèlement/l'intimidation
mediator|le médiateur
dispute|le différend/le litige
disagreement|le désaccord
to clash|s'affronter/se heurter
to fall out|se brouiller/se fâcher
estranged|en froid/éloigné
strained (relationship)|tendu
revenge|la vengeance
to retaliate|riposter/user de représailles
to bicker|se chamailler
to make amends|se racheter/réparer ses torts
to lose touch|perdre le contact/perdre de vue
rift|le fossé/la fracture
grievance|le grief/la doléance
rapport|l'entente/la complicité
commitment|l'engagement
showdown|l'épreuve de force/la confrontation
scapegoat|le bouc émissaire
intimacy|l'intimité
supportive|qui apporte son soutien/encourageant
close-knit|soudé/très uni
vindictive|vindicatif/rancunier
to stand up to|tenir tête à
to reconcile|réconcilier
to snub|snober/ignorer
feud|le conflit de longue date/la vendetta
backstabbing|les coups bas/les coups en traître
to belittle|rabaisser/dénigrer
condescending|condescendant/hautain
spite|la méchanceté/le dépit
to alienate|s'aliéner/se mettre à dos
to gang up on|se liguer contre
soulmate|l'âme sœur
to defuse|désamorcer
breakup|la rupture
to drift apart|s'éloigner l'un de l'autre
` },
{ name: 'Éducation & pédagogie', words: `
curriculum|le programme scolaire/le programme d'enseignement
assessment|l'évaluation
nursery school/kindergarten|l'école maternelle/la maternelle
primary school/elementary school|l'école primaire
middle school|le collège
boarding school|l'internat/le pensionnat
worksheet|la fiche d'exercices
report card/school report|le bulletin scolaire/le bulletin
attendance|l'assiduité/la présence
truancy|l'absentéisme scolaire/l'école buissonnière
detention|la retenue/la colle
to expel|renvoyer/exclure
punishment|la punition/la sanction
reward|la récompense
teaching|l'enseignement
learning|l'apprentissage
to memorise/to memorize|mémoriser/apprendre par cœur
illiterate|analphabète/illettré
learning disability|le trouble de l'apprentissage
tutoring|le soutien scolaire/les cours particuliers
homeschooling|l'instruction en famille/l'école à la maison
school trip/field trip|la sortie scolaire/le voyage scolaire
parents' evening|la réunion parents-professeurs
extracurricular|extrascolaire/parascolaire
to mark/to grade|corriger/noter
to fall behind|prendre du retard
pass mark|la moyenne/la note de passage
spelling|l'orthographe
dictation|la dictée
role-play|le jeu de rôle
self-taught|autodidacte
to instil/to instill|inculquer
upbringing|l'éducation
well-behaved|sage/bien élevé
lenient|indulgent/clément
times table|la table de multiplication
special needs|les besoins éducatifs particuliers
classroom|la salle de classe
staffroom|la salle des professeurs/la salle des profs
state school|l'école publique
lesson plan|la préparation de cours/le plan de cours
school uniform|l'uniforme scolaire
literacy|l'alphabétisation/la maîtrise de l'écrit
school holidays|les vacances scolaires
cheat sheet|l'antisèche
mock exam|l'examen blanc
teacher's pet|le chouchou du prof/le chouchou
dunce|le cancre
supply teacher/substitute teacher|le professeur remplaçant/le prof remplaçant
top of the class|le premier de la classe
schooling|la scolarité
multiple-choice question|le QCM/la question à choix multiple
` },
{ name: 'Psychologie & comportement', words: `
behaviour/behavior|le comportement
to behave|se comporter/se conduire
habit|l'habitude
addiction|la dépendance/l'addiction
self-esteem|l'estime de soi
burnout|l'épuisement professionnel/le burn-out
trauma|le traumatisme
therapist|le thérapeute/le psy
unconscious mind|l'inconscient
impulse|l'impulsion/le coup de tête
urge|la pulsion/l'envie pressante
craving|l'envie irrésistible/le besoin impérieux
denial|le déni
to cope|faire face/s'en sortir
peer pressure|la pression des pairs/la pression du groupe
willpower|la volonté/la force de volonté
to procrastinate|procrastiner/tergiverser
mindset|l'état d'esprit/la mentalité
attention span|la capacité d'attention/la capacité de concentration
nervous breakdown|la dépression nerveuse
eating disorder|le trouble alimentaire/le trouble du comportement alimentaire
to repress|refouler
to overthink|trop réfléchir/se prendre la tête
relapse|la rechute
withdrawal (symptoms)|le sevrage/l'état de manque
role model|le modèle/l'exemple à suivre
to lose one's temper|s'emporter/se mettre en colère
tantrum|la crise de colère/le caprice
self-control|la maîtrise de soi
composure|le sang-froid
to fidget|gigoter/ne pas tenir en place
hunch|le pressentiment/l'intuition
self-awareness|la conscience de soi
to trigger|déclencher/provoquer
to soothe|apaiser
to conform|se conformer/rentrer dans le moule
herd mentality|l'instinct grégaire/l'esprit moutonnier
to rebel|se rebeller/se révolter
attention-seeking|qui cherche à attirer l'attention
mood swings|les sautes d'humeur
delusion|l'illusion/le délire
memory (faculty)|la mémoire
to recall|se remémorer
counselling/counseling|le soutien psychologique/l'accompagnement psychologique
well-being/wellbeing|le bien-être
to brainwash|faire un lavage de cerveau à/endoctriner
erratic|imprévisible/irrégulier
uninhibited|décomplexé/sans inhibitions
sane|sain d'esprit
madness|la folie
coping mechanism|le mécanisme d'adaptation/la stratégie d'adaptation
inferiority complex|le complexe d'infériorité
addicted|accro/dépendant
` },
{ name: 'Religion, philosophie & croyances', words: `
faith|la foi
belief|la croyance
believer|le croyant
atheist|l'athée
prayer|la prière
to pray|prier
priest|le prêtre
nun|la religieuse/la bonne sœur
monk|le moine
rabbi|le rabbin
mosque|la mosquée
pilgrimage|le pèlerinage
sin|le péché
soul|l'âme
spirit (soul)|l'esprit
heaven|le paradis/les cieux
hell|l'enfer
angel|l'ange
devil|le diable/le démon
to worship|vénérer/adorer
scripture|les Écritures/les textes sacrés
ritual|le rituel/le rite
sacred|sacré
holy|saint
secular|laïque/séculier
fate|le destin/le sort
afterlife|l'au-delà/la vie après la mort
wisdom|la sagesse
ethics|l'éthique/la morale
virtue|la vertu
free will|le libre arbitre
to convert|se convertir/convertir
salvation|le salut
cult|la secte
deity|la divinité
altar|l'autel
clergy|le clergé
bishop|l'évêque
Christian|chrétien
Jewish|juif
Muslim|musulman
conscience|la conscience morale/la conscience
omen|le présage/le signe
to preach|prêcher/sermonner
shrine|le sanctuaire/le lieu saint
vow|le vœu
to fast|jeûner
evil|le mal
to repent|se repentir
devout|pieux/fervent
blessing|la bénédiction
curse|la malédiction
hymn|le cantique/l'hymne
` },
{ name: 'Histoire & civilisations', words: `
emperor|l'empereur
kingdom|le royaume
reign|le règne
throne|le trône
crown|la couronne
peasant|le paysan
knight|le chevalier
castle|le château fort/le château
lord|le seigneur
nobility|la noblesse
slavery|l'esclavage
settler|le colon
conquest|la conquête
uprising|le soulèvement/l'insurrection
ancient|antique/de l'Antiquité
Middle Ages|le Moyen Âge
Stone Age|l'âge de pierre
archaeology/archeology|l'archéologie
excavation/dig|les fouilles
ruins|les ruines
remains|les vestiges/les restes
artefact/artifact|l'objet ancien/l'artefact
tomb|le tombeau/la tombe
legacy|l'héritage/le legs
era|l'ère/l'époque
tribe|la tribu
the Enlightenment|les Lumières
the Crusades|les croisades
to abolish|abolir
to found|fonder
decline|le déclin
rise (of an empire)|l'essor/l'ascension
golden age|l'âge d'or
to oppress|opprimer
merchant|le marchand/le négociant
trade route|la route commerciale
BC|av. J.-C./avant Jésus-Christ
to date back to|remonter à/dater de
to unearth|déterrer/mettre au jour
cave painting|la peinture rupestre
hunter-gatherer|le chasseur-cueilleur
mummy (Egyptian)|la momie
plague|la peste
moat|les douves
drawbridge|le pont-levis
sword|l'épée
shield|le bouclier
spear|la lance
armour/armor|l'armure
coat of arms|les armoiries/le blason
jester|le bouffon
coronation|le couronnement
squire|l'écuyer
` },
{ name: 'Guerre & défense', words: `
battle|la bataille
troops|les troupes
navy|la marine
air force|l'armée de l'air
gun|l'arme à feu/le pistolet
rifle|le fusil
bullet|la balle
tank (military)|le char d'assaut/le char
landmine|la mine terrestre/la mine antipersonnel
ammunition|les munitions
to invade|envahir
siege|le siège
ally|l'allié
defeat|la défaite
to surrender|se rendre/capituler
ceasefire|le cessez-le-feu
truce|la trêve
casualties|les pertes humaines/les pertes
prisoner of war|le prisonnier de guerre
spy|l'espion
veteran|l'ancien combattant/le vétéran
military service|le service militaire
recruit|la recrue
to enlist|s'enrôler/s'engager dans l'armée
to shoot|tirer/abattre
airstrike|la frappe aérienne
defence/defense|la défense
to retreat|battre en retraite/se replier
front line|la ligne de front/le front
trench|la tranchée
disarmament|le désarmement
peacekeeper|le casque bleu/le soldat de la paix
guerrilla warfare|la guérilla
barracks|la caserne
warship|le navire de guerre
submarine|le sous-marin
fighter jet|l'avion de chasse
to wage war|faire la guerre/mener une guerre
sniper|le tireur d'élite/le sniper
air raid|le raid aérien/le bombardement
rank|le grade
to march|marcher au pas/défiler
deterrence|la dissuasion
arms race|la course aux armements
bloodshed|l'effusion de sang/le carnage
aircraft carrier|le porte-avions
machine gun|la mitrailleuse
trigger|la gâchette/la détente
to aim|viser
target|la cible
ambush|l'embuscade
reinforcements|les renforts
battlefield|le champ de bataille
` },
{ name: 'Catastrophes & secours', words: `
disaster|la catastrophe/le désastre
hurricane|l'ouragan
landslide|le glissement de terrain
to erupt|entrer en éruption
aftershock|la réplique
tremor|la secousse
rescue|le sauvetage
to rescue|secourir/sauver
emergency services|les secours/les services d'urgence
first aid|les premiers secours/les premiers soins
stretcher|le brancard/la civière
survivor|le survivant/le rescapé
victim|la victime
death toll|le bilan des victimes/le nombre de morts
rubble|les décombres/les gravats
to collapse|s'effondrer/s'écrouler
to crumble|s'effriter
to survive|survivre
warning|l'avertissement/l'alerte
fire extinguisher|l'extincteur
smoke|la fumée
blaze|le brasier
emergency exit|la sortie de secours
humanitarian aid|l'aide humanitaire
donation|le don
aid worker|l'humanitaire/le travailleur humanitaire
stranded|bloqué/en rade
trapped|pris au piège/coincé
missing|disparu
search party|l'équipe de recherche
fire hydrant|la bouche d'incendie
CPR|le massage cardiaque/la réanimation cardio-pulmonaire
to resuscitate|réanimer
to choke|s'étouffer
to flood|inonder
to bury|ensevelir/enterrer
emergency|l'urgence
hazard|le danger/le risque
safety|la sécurité
aftermath|les suites/les lendemains
to rebuild|reconstruire
displaced person|la personne déplacée/le déplacé
to perish|périr
helpless|impuissant/sans défense
fire engine|le camion de pompiers
drinking water|l'eau potable
mudslide|la coulée de boue
smoke detector|le détecteur de fumée
state of emergency|l'état d'urgence
looting|le pillage
to overflow|déborder
sandbag|le sac de sable
wreckage|les débris
` },
{ name: 'Criminalité & enquête', words: `
murder|le meurtre
murderer|le meurtrier/l'assassin
burglary|le cambriolage
robbery|le braquage/le vol à main armée
theft|le vol
shoplifting|le vol à l'étalage
pickpocket|le pickpocket/le voleur à la tire
to mug|agresser/dépouiller
kidnapping|l'enlèvement/le kidnapping
hostage|l'otage
ransom|la rançon
scam|l'arnaque/l'escroquerie
crook|l'escroc/l'arnaqueur
blackmail|le chantage
bribe|le pot-de-vin
drug dealer|le dealer/le trafiquant de drogue
smuggling|la contrebande
detective|l'inspecteur/l'enquêteur/le détective
investigation|l'enquête
clue|l'indice
fingerprint|l'empreinte digitale
motive|le mobile
crime scene|la scène de crime/la scène du crime
forensics|la police scientifique
statement|la déposition/la déclaration
confession|les aveux
handcuffs|les menottes
undercover|infiltré/sous couverture
informant|l'indic/l'informateur
to track down|retrouver la trace de/traquer
to break into|entrer par effraction
to stab|poignarder
accomplice|le complice
mastermind|le cerveau
loot|le butin
CCTV|la vidéosurveillance
to frame|faire accuser à tort/monter un coup contre
tip-off|le renseignement/le signalement
arson|l'incendie criminel
hit-and-run|le délit de fuite
money laundering|le blanchiment d'argent
assault|l'agression/les voies de fait
at gunpoint|sous la menace d'une arme
thug|le voyou/le malfrat
culprit|le coupable
wanted (by the police)|recherché
the underworld|la pègre/le milieu
to investigate|enquêter/mener une enquête
forgery|la falsification/la contrefaçon
manhunt|la chasse à l'homme
embezzlement|le détournement de fonds
eyewitness|le témoin oculaire
stakeout|la planque
` },
{ name: 'Commerce & marketing', words: `
market research|l'étude de marché
target audience|le public cible
consumer|le consommateur
retailer|le détaillant/le revendeur
wholesaler|le grossiste
branding|l'image de marque
advertising campaign|la campagne publicitaire/la campagne de pub
launch (product)|le lancement
packaging|l'emballage/le conditionnement
factory outlet|le magasin d'usine
out of stock|en rupture de stock
shipping costs|les frais de port/les frais d'expédition
market share|la part de marché
competitor|le concurrent
loyalty card|la carte de fidélité
customer service|le service client/le service clientèle
after-sales service|le service après-vente/le SAV
warranty/guarantee|la garantie
profit margin|la marge bénéficiaire/la marge
to advertise|faire de la publicité pour
to target|cibler
to boost|stimuler/doper/relancer
goods|les marchandises/les biens
door-to-door selling|le porte-à-porte
cold calling|le démarchage téléphonique
satisfaction survey|l'enquête de satisfaction
purchase|l'achat
shop window|la vitrine
to window-shop|faire du lèche-vitrine
stall|l'étal/le stand
trade fair|le salon professionnel/la foire commerciale
overpriced|hors de prix/trop cher
affordable|abordable
in bulk|en vrac/en gros
mail order|la vente par correspondance
to haggle|marchander
brand awareness|la notoriété de marque
pop-up shop|la boutique éphémère
flagship store|le magasin phare
barcode|le code-barres
to market|commercialiser
shopper|l'acheteur
impulse buy|l'achat impulsif/l'achat coup de cœur
billboard|le panneau publicitaire
leaflet/flyer|le prospectus/le dépliant
voucher|le bon d'achat/le bon de réduction
market leader|le leader du marché/le numéro un du marché
high-end/upmarket|haut de gamme
downmarket|bas de gamme
price war|la guerre des prix
clearance sale|la liquidation/le déstockage
catchy|accrocheur
department store|le grand magasin
` },
{ name: 'Mode & beauté', words: `
fashion designer|le styliste/le créateur de mode
fashion show|le défilé de mode
catwalk/runway|le podium
model (fashion)|le mannequin
trend|la tendance
trendy|branché/à la mode
stylish|élégant/chic
outfit|la tenue
hem|l'ourlet
sleeve|la manche
collar|le col
zip/zipper|la fermeture éclair/la fermeture à glissière
lace (fabric)|la dentelle
suede|le daim
polka-dot|à pois
floral|à fleurs/fleuri
tight (clothes)|serré/moulant
loose (clothes)|ample
to fit (size)|être à la bonne taille
to suit|aller bien à/flatter
to match|être assorti à/aller avec
jewellery/jewelry|les bijoux
high heels|les talons hauts/les talons
blouse|le chemisier
make-up/makeup|le maquillage
lipstick|le rouge à lèvres
nail polish/nail varnish|le vernis à ongles
foundation (make-up)|le fond de teint
hairstyle|la coiffure
to dye|teindre
highlights (hair)|les mèches
beauty salon|l'institut de beauté/le salon de beauté
dressed up|sur son trente-et-un/endimanché
casual|décontracté
dress code|le code vestimentaire
old-fashioned|démodé/vieux jeu
bow tie|le nœud papillon
alterations|les retouches
embroidery|la broderie
ready-to-wear|le prêt-à-porter
tailor-made|sur mesure
facial|le soin du visage
lining|la doublure
cufflinks|les boutons de manchette
brooch|la broche
waistcoat|le gilet de costume/le gilet
corduroy|le velours côtelé
eyeshadow|l'ombre à paupières/le fard à paupières
perm|la permanente
makeover|le relooking/la transformation
cosmetic surgery|la chirurgie esthétique
turtleneck/polo neck|le col roulé/le pull à col roulé
designer label|la marque de créateur
` },
{ name: 'Gastronomie & vin', words: `
vineyard|le vignoble
winegrower|le viticulteur/le vigneron
winery|le domaine viticole/l'exploitation viticole
grape harvest|les vendanges
grape variety|le cépage
wine tasting|la dégustation de vin/la dégustation
cork|le bouchon
to uncork|déboucher
sparkling wine|le vin mousseux/le vin pétillant
full-bodied|corsé/charpenté
oaky|boisé
aftertaste|l'arrière-goût
flavour/flavor|la saveur/le goût
seasoning|l'assaisonnement
delicacy|le mets raffiné/la spécialité
tasting menu|le menu dégustation
food and wine pairing|l'accord mets-vin/l'accord mets et vins
cheese board|le plateau de fromages
truffle|la truffe
wild game|le gibier
duck breast|le magret de canard/le magret
broth|le bouillon
to garnish|garnir/décorer
gourmet|le gourmet/le gastronome
to savour/to savor|savourer
mouth-watering|appétissant/alléchant
bland|fade/insipide
tender (meat)|tendre/fondant
creamy|crémeux/onctueux
stuffed|farci
vintage (wine)|le millésime
tipsy|pompette/éméché
to toast (drink)|porter un toast/trinquer
to sip|siroter
caterer|le traiteur
fine dining|la haute gastronomie/la grande cuisine
to drizzle|arroser d'un filet/verser un filet de
to sprinkle|saupoudrer/parsemer
dash (small amount)|le trait/le soupçon
gluttony|la gourmandise/la gloutonnerie
corked (wine)|bouchonné
to decant|décanter/carafer
wine list|la carte des vins
scallop|la coquille Saint-Jacques/la Saint-Jacques
signature dish|le plat signature/le plat emblématique
cured ham|le jambon cru/le jambon sec
to sear|saisir
to poach (cooking)|pocher
to deglaze|déglacer
tangy|acidulé
spittoon|le crachoir
crispy|croustillant
peppery|poivré
` },
{ name: 'Mécanique & réparations', words: `
gear (toothed wheel)|l'engrenage/la roue dentée
cog|le rouage
lever|le levier
pulley|la poulie
axle|l'essieu
shaft|l'arbre de transmission/l'axe
bearing|le roulement/le roulement à billes
valve|la soupape/la valve
pump|la pompe
gasket|le joint
grease|la graisse
wear and tear|l'usure
worn (out)|usé/usagé
spare part|la pièce de rechange/la pièce détachée
faulty|défectueux
malfunction|le dysfonctionnement/la défaillance
to overheat|surchauffer
torque|le couple
horsepower|le cheval-vapeur/les chevaux
spark plug|la bougie d'allumage/la bougie
exhaust pipe|le pot d'échappement
car jack|le cric
short circuit|le court-circuit
fuse|le fusible
warning light|le voyant/le voyant lumineux
inner tube|la chambre à air
brake pads|les plaquettes de frein
service (vehicle)|la révision/l'entretien
MOT (UK)|le contrôle technique
to tow|remorquer
timing belt|la courroie de distribution
starter motor|le démarreur
ignition|l'allumage
shock absorber|l'amortisseur
to jam|se coincer/s'enrayer
to weld|souder
user manual|le mode d'emploi/la notice
oil change|la vidange
jump leads/jumper cables|les câbles de démarrage
dent|la bosse
scratch|la rayure/l'éraflure
bodywork|la carrosserie
hubcap|l'enjoliveur
dipstick|la jauge d'huile
crankshaft|le vilebrequin
coolant|le liquide de refroidissement
steering|la direction
gear lever/gearstick|le levier de vitesse
to jump-start|démarrer avec des câbles
to idle|tourner au ralenti
handbrake|le frein à main
vice (tool)/vise|l'étau
washer (ring)|la rondelle
` },
{ name: 'Adverbes (2)', words: `
apparently|apparemment/visiblement
barely|tout juste/de justesse
clearly|clairement/manifestement
constantly|constamment/sans cesse
deliberately|délibérément/volontairement
fortunately|heureusement
gradually|progressivement/peu à peu
honestly|honnêtement/sincèrement
increasingly|de plus en plus
largely|en grande partie/majoritairement
likewise|de même/pareillement
merely|seulement/uniquement
mainly|principalement/essentiellement
necessarily|nécessairement/forcément
nevertheless|néanmoins/toutefois
obviously|évidemment/bien sûr
originally|à l'origine/au départ
partly|en partie/partiellement
possibly|éventuellement/possiblement
presumably|vraisemblablement/sans doute
seemingly|en apparence
slightly|légèrement/un peu
strongly|fortement/vivement
surely|sûrement/assurément
thoroughly|à fond/minutieusement
truly|véritablement/réellement
ultimately|en définitive/en fin de compte
undoubtedly|indubitablement/sans aucun doute
utterly|totalement/absolument
widely|largement/couramment
willingly|volontiers/de bon gré
somehow|d'une manière ou d'une autre
elsewhere|ailleurs
ahead|en avant/en tête
fully|pleinement/entièrement
deeply|profondément
kindly|gentiment/aimablement
gently|doucement/délicatement
neatly|proprement/avec soin
properly|correctement/comme il faut
rightly|à juste titre/avec raison
wrongly|à tort
virtually|pratiquement/quasiment
regardless|malgré tout/quoi qu'il en soit
reluctantly|à contrecœur
hopefully|avec un peu de chance/espérons-le
incidentally|soit dit en passant/accessoirement
allegedly|prétendument/soi-disant
overly|excessivement/outre mesure
sharply|nettement/brusquement
unexpectedly|de manière inattendue/à l'improviste
somewhat|quelque peu
seldom|rarement/guère
` },
{ name: 'Noms abstraits', words: `
kindness|la gentillesse/la bonté
success|le succès
failure|l'échec
awareness|la prise de conscience/la sensibilisation
purpose|la raison d'être/la finalité
ability|la capacité/l'aptitude
attempt|la tentative/l'essai
outcome|le résultat/l'issue
approach|l'approche/la démarche
assumption|l'hypothèse/la supposition
tendency|le penchant/la propension
threat|la menace
damage|les dégâts/les dommages
harm|le tort/le préjudice
benefit|l'avantage/le bienfait
drawback|l'inconvénient
lack|le manque
balance|l'équilibre
happiness|le bonheur
mercy|la clémence/la miséricorde
convenience|la commodité/le côté pratique
significance|la portée/l'importance
relevance|la pertinence
greed|la cupidité/l'avidité
fame|la célébrité/la renommée
prejudice|le préjugé
fairness|l'équité/l'impartialité
doubt|le doute
willingness|la bonne volonté/l'empressement
means|le moyen
reason|la raison
hardship|les épreuves/les difficultés
struggle|la lutte/le combat
burden|le fardeau/la charge
extent|l'étendue/le degré
range|l'éventail/la gamme
scope|le champ d'application/l'ampleur
feature|la caractéristique/la particularité
asset|l'atout
lifestyle|le mode de vie
pace|le rythme/l'allure
pleasure|le plaisir
nonsense|les bêtises/les absurdités
common sense|le bon sens
boredom|l'ennui
hindsight|le recul
foresight|la prévoyance/la clairvoyance
insight|la perspicacité/l'aperçu
breakthrough|la percée/l'avancée décisive
downfall|la chute/la déchéance
gist|l'essentiel/l'idée générale
cowardice|la lâcheté
laziness|la paresse
` },
{ name: 'Verbes avancés (2)', words: `
to undermine|saper/fragiliser
to bolster|renforcer/consolider
to hinder|entraver/gêner
to foster|favoriser/encourager
to curb|freiner/limiter
to thrive|prospérer/s'épanouir
to dwindle|diminuer/s'amenuiser
to cope with|faire face à/s'en sortir
to enhance|rehausser/accroître/mettre en valeur
to undertake|entreprendre
to withstand|résister à
to endure|endurer/subir
to cling to|s'accrocher à/se cramponner à
to seize|saisir/s'emparer de
to squander|dilapider/gâcher
to wield (a weapon, power)|brandir/détenir
to exert|exercer
to entail|entraîner/occasionner
to thwart|contrecarrer/déjouer
to mitigate|atténuer/modérer
to alleviate|soulager/apaiser
to exacerbate|exacerber/aggraver
to jeopardise/to jeopardize|compromettre/mettre en péril
to compel|contraindre/obliger
to discard|écarter/se débarrasser de
to harness|exploiter/canaliser
to hoard|amasser/stocker
to linger|s'attarder/persister
to loom|se profiler/planer
to outweigh|l'emporter sur/primer sur
to overlook (neglect)|négliger/laisser passer
to oversee|superviser/surveiller
to retrieve|récupérer
to stifle|étouffer/réprimer
to strive|s'efforcer/s'évertuer
to tamper with|trafiquer/altérer
to unveil|dévoiler/inaugurer
to uproot|déraciner
to wane|décliner/s'estomper
to devise|concevoir/élaborer
to dispel|dissiper
to elicit|susciter/provoquer
to encompass|englober
to offset|compenser/contrebalancer
to refrain|s'abstenir
to relish|savourer/se délecter de
to stem (the flow)|endiguer/enrayer
to curtail|restreindre/écourter
to disrupt|perturber
to unravel|démêler/se défaire
to hone|perfectionner/affûter
to ensue|s'ensuivre/découler
to incur|encourir/s'exposer à
` },
{ name: 'Adjectifs avancés (2)', words: `
ubiquitous|omniprésent
relentless|implacable/incessant
seamless|fluide/sans accroc
cumbersome|encombrant/pesant
bleak|morne/désolé
daunting|intimidant/décourageant
feasible|faisable/réalisable
flawed|imparfait/défectueux
flawless|parfait/irréprochable/sans défaut
hazardous|périlleux/risqué
noteworthy|remarquable/notable
drastic|radical/draconien
paramount|primordial/capital
pivotal|déterminant/central
pointless|vain/sans intérêt
prominent|éminent/en vue
rampant|galopant/effréné
redundant (superfluous)|superflu/redondant
scathing|cinglant/acerbe
sparse|clairsemé/épars
staggering|stupéfiant/ahurissant
stark|saisissant/austère
tedious|fastidieux/rébarbatif
tenuous|ténu/fragile
trivial|insignifiant/anodin
unprecedented|sans précédent/inédit
versatile|polyvalent
compelling|convaincant/captivant
conspicuous|voyant/bien visible
elusive|insaisissable/introuvable
far-fetched|tiré par les cheveux/invraisemblable
gruesome|macabre/horrible
hectic|trépidant/mouvementé
impending|imminent
inherent|inhérent/intrinsèque
intricate|complexe/élaboré
lavish|somptueux/fastueux
meagre/meager|maigre/dérisoire
mundane|banal/terre à terre
notorious|tristement célèbre/notoire
blatant|flagrant/éhonté
dubious|douteux/suspect
detrimental|préjudiciable/néfaste
fleeting|fugace/éphémère
makeshift|de fortune/improvisé
precarious|précaire
shoddy|bâclé/de mauvaise qualité
skewed|biaisé/faussé
tentative|provisoire/hésitant
widespread|répandu/généralisé
stringent|rigoureux/strict
cursory|sommaire/superficiel
unscathed|indemne/sain et sauf
` },
{ name: 'Langage administratif', words: `
red tape|la bureaucratie/la paperasserie
form (document)|le formulaire
proof of address|le justificatif de domicile
supporting documents|les pièces justificatives
birth certificate|l'acte de naissance/l'extrait de naissance
certificate|le certificat/l'attestation
applicant|le demandeur/le candidat
application (request)|la demande/la candidature
to issue (a document)|délivrer/émettre
to renew|renouveler
to expire|expirer/arriver à échéance
valid|valable/valide
time limit|le délai
to enclose|joindre
enclosed|ci-joint/ci-inclus
the undersigned|le soussigné
hereby|par la présente
pursuant to|en vertu de/en application de
in accordance with|conformément à
compliance|la conformité/le respect des règles
to comply with|se conformer à/respecter
regulation|la réglementation/le règlement
decree|le décret/l'arrêté
civil service|la fonction publique
allowance (benefit)|l'allocation/l'indemnité
social security|la sécurité sociale
eligible|admissible/éligible
to be entitled to|avoir droit à
appeal (against a decision)|le recours
acknowledgement of receipt|l'accusé de réception
registered letter|la lettre recommandée
sender|l'expéditeur
recipient|le destinataire
power of attorney|la procuration
sworn statement|la déclaration sous serment/la déclaration sur l'honneur
certified copy|la copie certifiée conforme
processing fee|les frais de dossier
exemption|l'exonération/la dispense
residence permit|le titre de séjour/le permis de séjour
pending|en attente/en suspens
marital status|la situation familiale/l'état civil
maiden name|le nom de jeune fille
dependant/dependent|la personne à charge
tick box/checkbox|la case à cocher
to whom it may concern|à qui de droit
means-tested|soumis à conditions de ressources
census|le recensement
block capitals|les majuscules d'imprimerie
duplicate (copy)|le duplicata/le double
to initial|parapher
arrears|les arriérés
deadline extension|la prolongation du délai/le report
to certify|certifier/attester
` },
{ name: 'Médecine & santé publique', words: `
outbreak|l'épidémie/la flambée épidémique
pandemic|la pandémie
contagious|contagieux
strain (of a virus)|la souche
herd immunity|l'immunité collective
antibodies|les anticorps
booster (shot)|la dose de rappel/le rappel
quarantine|la quarantaine
lockdown|le confinement
contact tracing|le traçage des contacts/le suivi des cas contacts
social distancing|la distanciation sociale
hand sanitiser/hand sanitizer|le gel hydroalcoolique
public health|la santé publique
healthcare|les soins de santé/le système de santé
ward (in a hospital)|le service hospitalier/la salle
intensive care|les soins intensifs/la réanimation
outpatient|le patient externe/le patient en ambulatoire
diagnosis|le diagnostic
prognosis|le pronostic
ultrasound (scan)|l'échographie
stroke (medical)|l'AVC/l'accident vasculaire cérébral
heart attack|la crise cardiaque/l'infarctus
tumour/tumor|la tumeur
diabetes|le diabète
obesity|l'obésité
chronic|chronique
measles|la rougeole
life expectancy|l'espérance de vie
mortality rate|le taux de mortalité
sanitation|l'assainissement/l'hygiène publique
carrier (of a disease)|le porteur
incubation period|la période d'incubation
clinical trial|l'essai clinique
malaria|le paludisme
withdrawal symptoms|les symptômes de sevrage/le manque
anaesthetic/anesthetic|l'anesthésique/l'anesthésie
transplant|la greffe/la transplantation
to contract (a disease)|contracter
to eradicate|éradiquer/éliminer
life-threatening|potentiellement mortel/qui met la vie en danger
medical record|le dossier médical
chickenpox|la varicelle
whooping cough|la coqueluche
tuberculosis|la tuberculose
nursing home|la maison de retraite/l'EHPAD
bedridden|alité/cloué au lit
seizure (medical)|la crise d'épilepsie/la convulsion
inpatient|le patient hospitalisé
organ donation|le don d'organes
healthcare worker|le soignant/le personnel soignant
infection rate|le taux d'infection/le taux de contamination
birth rate|le taux de natalité
asymptomatic|asymptomatique
` },
{ name: 'Climat & écologie', words: `
biodiversity|la biodiversité
ecosystem|l'écosystème
greenhouse gas|le gaz à effet de serre
fossil fuels|les combustibles fossiles/les énergies fossiles
deforestation|la déforestation
reforestation|le reboisement/la reforestation
permafrost|le pergélisol
sea level rise|la montée des eaux/l'élévation du niveau de la mer
rainfall|les précipitations
acid rain|les pluies acides
air quality|la qualité de l'air
pollutant|le polluant
fine particles|les particules fines
landfill|la décharge/le site d'enfouissement
single-use|à usage unique/jetable
to sort (waste)|trier
litter|les détritus/les déchets sauvages
carbon neutral|neutre en carbone
carbon offsetting|la compensation carbone
carbon sink|le puits de carbone
carbon tax|la taxe carbone
energy transition|la transition énergétique
tipping point|le point de bascule/le point de non-retour
ozone layer|la couche d'ozone
overfishing|la surpêche
poaching|le braconnage
nature reserve|la réserve naturelle
wetlands|les zones humides
coral bleaching|le blanchissement des coraux
water shortage|la pénurie d'eau
climate refugee|le réfugié climatique
climate sceptic/climate skeptic|le climatosceptique
environmentalist|l'écologiste/l'environnementaliste
oil spill|la marée noire
toxic waste|les déchets toxiques
monsoon|la mousson
sustainable development|le développement durable
circular economy|l'économie circulaire
zero waste|le zéro déchet
food waste|le gaspillage alimentaire
greenwashing|l'écoblanchiment/le greenwashing
invasive species|l'espèce invasive/l'espèce envahissante
groundwater|les eaux souterraines/la nappe phréatique
sewage|les eaux usées
to deplete|épuiser/appauvrir
sustainability|la durabilité
to thaw|dégeler
eco-anxiety|l'éco-anxiété
mass extinction|l'extinction de masse
melting ice|la fonte des glaces
exhaust fumes|les gaz d'échappement
habitat loss|la perte d'habitat
temperature rise|la hausse des températures
` },
{ name: 'Astronomie & espace', words: `
universe|l'univers
galaxy|la galaxie
the Milky Way|la Voie lactée
solar system|le système solaire
dwarf planet|la planète naine
exoplanet|l'exoplanète
orbit|l'orbite
to orbit|graviter autour de/être en orbite autour de
comet|la comète
shooting star|l'étoile filante
meteorite|la météorite
asteroid|l'astéroïde
black hole|le trou noir
nebula|la nébuleuse
light-year|l'année-lumière
celestial body|le corps céleste
observatory|l'observatoire
astronomer|l'astronome
astrophysics|l'astrophysique
rocket|la fusée
launch pad|le pas de tir/l'aire de lancement
lift-off/liftoff|le décollage
countdown|le compte à rebours
space station|la station spatiale
space shuttle|la navette spatiale
probe (space)|la sonde
rover|l'astromobile/le rover
spacesuit|la combinaison spatiale
spacewalk|la sortie dans l'espace/la sortie extravéhiculaire
weightlessness|l'apesanteur
re-entry|la rentrée atmosphérique
space debris|les débris spatiaux
payload|la charge utile
moon landing|l'alunissage
crater|le cratère
solar eclipse|l'éclipse solaire
full moon|la pleine lune
crescent moon|le croissant de lune
the Pole Star/the North Star|l'étoile polaire
the Great Bear/the Big Dipper|la Grande Ourse
solar flare|l'éruption solaire
northern lights|l'aurore boréale/les aurores boréales
equinox|l'équinoxe
solstice|le solstice
alien (from space)|l'extraterrestre
UFO|l'OVNI
Venus|Vénus
Saturn|Saturne
stargazing|l'observation des étoiles
space race|la course à l'espace
sunspot|la tache solaire
flying saucer|la soucoupe volante
mission control|le centre de contrôle
` },
{ name: 'Mathématiques & logique', words: `
equation|l'équation
subtraction|la soustraction
remainder|le reste
numerator|le numérateur
denominator|le dénominateur
ratio|le ratio/la proportion
median|la médiane
probability|la probabilité
even number|le nombre pair
odd number|le nombre impair
prime number|le nombre premier
whole number/integer|le nombre entier
square root|la racine carrée
squared|au carré
exponent|l'exposant
infinity|l'infini
graph|le graphique/le graphe
axis|l'axe
coordinates|les coordonnées
right angle|l'angle droit
diameter|le diamètre
radius|le rayon
perpendicular|perpendiculaire
diagonal|la diagonale
algebra|l'algèbre
calculus|le calcul infinitésimal/l'analyse
proof (in maths)|la démonstration
premise|la prémisse
reasoning|le raisonnement
fallacy|le sophisme/le raisonnement fallacieux
to infer|déduire/inférer
counterexample|le contre-exemple
consistent (logic)|cohérent
sequence|la suite
standard deviation|l'écart type
pie chart|le diagramme circulaire/le camembert
pair of compasses|le compas
protractor|le rapporteur
greater than|supérieur à
given that|étant donné que/vu que
hence|d'où/de ce fait
brainteaser|le casse-tête
less than|inférieur à
set square|l'équerre
it follows that|il s'ensuit que
the converse|la réciproque
bar chart|le diagramme en barres/l'histogramme
circumference|la circonférence
perimeter|le périmètre
to plot (a graph)|tracer
QED|CQFD
syllogism|le syllogisme
` },
{ name: 'Informatique & technologies', words: `
hardware|le matériel informatique/le matériel
operating system|le système d'exploitation
RAM|la mémoire vive
hard drive|le disque dur
motherboard|la carte mère
graphics card|la carte graphique
USB stick/flash drive|la clé USB
microchip|la puce électronique/la puce
touchpad/trackpad|le pavé tactile
router|le routeur/la box
cloud computing|l'informatique en nuage/le cloud
encryption|le chiffrement/le cryptage
firewall|le pare-feu
malware|le logiciel malveillant
data breach|la fuite de données/la violation de données
two-factor authentication|la double authentification/l'authentification à deux facteurs
bug (software)|le bug/le bogue
glitch|le pépin/le dysfonctionnement
to debug|déboguer
patch (software)|le correctif
source code|le code source
programming language|le langage de programmation
developer (software)|le développeur/le programmeur
artificial intelligence|l'intelligence artificielle
machine learning|l'apprentissage automatique
database|la base de données
word processor|le traitement de texte
user-friendly|convivial/facile à utiliser
keyboard shortcut|le raccourci clavier
to drag and drop|glisser-déposer
to copy and paste|copier-coller
to uninstall|désinstaller
to reboot/to restart|redémarrer
to reset|réinitialiser
backup|la sauvegarde/la copie de sauvegarde
upgrade|la mise à niveau
troubleshooting|le dépannage
drop-down menu|le menu déroulant
toolbar|la barre d'outils
tech support|l'assistance technique/le support technique
IT (information technology)|l'informatique
byte|l'octet
algorithm|l'algorithme
cybersecurity|la cybersécurité
virtual reality|la réalité virtuelle
open-source software|le logiciel libre
desktop computer|l'ordinateur de bureau
to sync|synchroniser
circuit board|le circuit imprimé
command line|la ligne de commande
to encrypt|chiffrer/crypter
data centre/data center|le centre de données
tech-savvy|calé en informatique/à l'aise avec la technologie
` },
{ name: 'Immobilier & construction', words: `
building site/construction site|le chantier
property developer|le promoteur immobilier
contractor|l'entrepreneur en bâtiment/l'entrepreneur
site manager/foreman|le chef de chantier/le contremaître
surveyor (land)|le géomètre
building permit/planning permission|le permis de construire
building regulations|les normes de construction
foundations|les fondations
load-bearing wall|le mur porteur
partition wall|la cloison
joist|la solive
rafter|le chevron
scaffolding|l'échafaudage
crane (machine)|la grue
excavator/digger|la pelleteuse
cement mixer|la bétonnière
hard hat|le casque de chantier
reinforced concrete|le béton armé
mortar|le mortier
breeze block/cinder block|le parpaing
plasterboard/drywall|la plaque de plâtre/le placo
timber frame|l'ossature bois/la structure en bois
insulation|l'isolation
double glazing|le double vitrage
asbestos|l'amiante
subsidence|l'affaissement de terrain/l'affaissement
gutter|la gouttière
tiler|le carreleur
refurbishment|la remise à neuf/la réhabilitation/la rénovation
extension (of a house)|l'agrandissement/l'extension
loft conversion|l'aménagement des combles
real estate|l'immobilier
property market|le marché immobilier
building plot|le terrain à bâtir
co-ownership|la copropriété
title deed|le titre de propriété/l'acte de propriété
notary|le notaire
valuation|l'estimation/l'évaluation
asking price|le prix demandé
property tax|la taxe foncière
new build|la construction neuve/le logement neuf
floor area|la surface habitable
girder|la poutrelle
lintel|le linteau
formwork|le coffrage
structural engineer|l'ingénieur structure
earthworks|le terrassement
waterproofing|l'étanchéité
roof tiles|les tuiles
completion date|la date d'achèvement/la date de livraison
land registry|le cadastre
stamp duty|les droits de mutation/les frais de notaire
rental yield|le rendement locatif
` },
{ name: 'Mer & navigation', words: `
ship|le navire
sailing boat/sailboat|le voilier
lifeboat|le canot de sauvetage
trawler|le chalutier
tanker|le pétrolier
container ship|le porte-conteneurs
fleet|la flotte
crew|l'équipage
hull|la coque
stern|la poupe/l'arrière
port (left side)|bâbord
starboard|tribord
mast|le mât
sail|la voile
rudder|le gouvernail
keel|la quille
anchor|l'ancre
porthole|le hublot
hold (of a ship)|la cale
on deck|sur le pont
buoy|la bouée
life jacket|le gilet de sauvetage
knot (speed)|le nœud
sea chart|la carte marine
course (of a ship)|le cap
to steer (a boat)|barrer/piloter
oar|la rame/l'aviron
to capsize|chavirer
shipwreck|le naufrage
wreck|l'épave
castaway|le naufragé
to moor|amarrer
marina|le port de plaisance
swell|la houle
headwind|le vent contraire/le vent de face
rough sea|la mer agitée/la mer forte
the high seas|la haute mer/le large
seasickness|le mal de mer
to set sail|prendre la mer/appareiller/lever l'ancre
to run aground|s'échouer
coastguard|le garde-côte/les garde-côtes
wake (of a ship)|le sillage
cabin boy|le mousse
seaworthy|en état de naviguer
rowing boat/rowboat|la barque
dinghy|le canot/l'annexe
nautical mile|le mille marin/le mille nautique
to tack|louvoyer/virer de bord
tailwind|le vent arrière
gale|le coup de vent
mooring|le mouillage/l'amarrage
rigging|le gréement
to disembark|débarquer
` },
{ name: 'Compétition & performance sportive', words: `
tournament|le tournoi
championship|le championnat
league|la ligue
qualifying round|le tour de qualification/les qualifications
knockout stage|la phase à élimination directe
quarter-final|le quart de finale
semi-final|la demi-finale
runner-up|le deuxième/le second
defending champion/title holder|le tenant du titre
underdog|l'outsider
favourite/favorite (to win)|le favori
contender|le prétendant
ranking|le classement
personal best|le record personnel
time trial|le contre-la-montre
false start|le faux départ
penalty shoot-out|la séance de tirs au but/les tirs au but
injury time|les arrêts de jeu/le temps additionnel
to equalise/to equalize|égaliser
to concede (a goal)|encaisser
comeback|la remontée/le retour en force
winning streak|la série de victoires
to forfeit|déclarer forfait
doping|le dopage
drug test|le contrôle antidopage
fair play|le fair-play/l'esprit sportif
prize money|la prime/la dotation
home game|le match à domicile
away game|le match à l'extérieur
setback|le revers/le contretemps
slump|le passage à vide/la baisse de régime
momentum|la dynamique/l'élan
rookie|la recrue/le débutant
head-to-head|le face-à-face/la confrontation directe
to compete|concourir/être en compétition/rivaliser
to clinch (a title)|décrocher/remporter
tiebreak|le jeu décisif/le tie-break
substitute|le remplaçant
teammate|le coéquipier
squad|l'effectif/la sélection
pacemaker (in a race)|le lièvre
the stakes|l'enjeu/les enjeux
to qualify|se qualifier
match point|la balle de match
world record|le record du monde
walkover|la victoire par forfait
yellow card|le carton jaune
to be sent off|être expulsé
hat-trick|le triplé
to outclass|surclasser
narrow defeat|la courte défaite
gold medallist/gold medalist|le médaillé d'or
peak form|la forme optimale/le pic de forme
` },
{ name: 'Nutrition & forme physique', words: `
protein|les protéines/la protéine
carbohydrates/carbs|les glucides
fats (nutrients)|les lipides/les graisses
fibre/fiber|les fibres
nutrient|le nutriment/l'élément nutritif
deficiency|la carence
calorie intake|l'apport calorique
empty calories|les calories vides
saturated fat|les graisses saturées/les acides gras saturés
added sugars|les sucres ajoutés
processed food|les aliments transformés/les produits transformés
wholegrain/wholemeal|complet
starchy foods|les féculents
pulses|les légumineuses/les légumes secs
dairy products|les produits laitiers
oily fish|les poissons gras
junk food|la malbouffe
sugary drinks|les boissons sucrées
food supplement|le complément alimentaire
balanced diet|l'alimentation équilibrée
serving|la portion
snacking|le grignotage
to snack|grignoter
to binge|faire des excès/se goinfrer
dehydrated|déshydraté
vegan|végan/végétalien
lactose intolerant|intolérant au lactose
intermittent fasting|le jeûne intermittent
crash diet|le régime express/le régime draconien
nutritionist/dietitian|le nutritionniste/le diététicien
BMI|l'IMC
body fat|la masse grasse
toned|tonique/ferme
fitness|la forme physique/la condition physique
interval training|l'entraînement fractionné/le fractionné
flexibility|la souplesse
brisk walk|la marche rapide
aching muscles|les courbatures
recovery|la récupération
heart rate|la fréquence cardiaque/le rythme cardiaque
sedentary|sédentaire
fitness tracker|le bracelet connecté/la montre connectée
bodybuilding|la musculation
overtraining|le surentraînement
pulled muscle|le claquage/l'élongation
low-fat|allégé/à faible teneur en matières grasses
sugar-free|sans sucre
gluten-free|sans gluten
out of shape|pas en forme/hors de forme
weight loss|la perte de poids
weight gain|la prise de poids
nutritional value|la valeur nutritive
energy bar|la barre énergétique/la barre de céréales
` },
{ name: 'Le temps qui passe : expressions & chronologie', words: `
decade|la décennie
millennium|le millénaire
fortnight|la quinzaine/quinze jours
nowadays|de nos jours/à notre époque
lately|dernièrement/ces derniers temps
formerly|autrefois/anciennement
once upon a time|il était une fois
in the meantime|en attendant/entre-temps
beforehand|au préalable/à l'avance
afterwards|par la suite/plus tard
from now on|désormais/dorénavant/à partir de maintenant
in the long run|à long terme/à la longue
sooner or later|tôt ou tard
in the nick of time|juste à temps/in extremis
on the dot|pile/précises
around the clock|24 heures sur 24/jour et nuit
every other day|un jour sur deux/tous les deux jours
ages ago|il y a une éternité/il y a des lustres
dawn|l'aube/l'aurore
dusk|le crépuscule/la tombée de la nuit
overnight|du jour au lendemain/pendant la nuit
in hindsight|avec le recul/rétrospectivement
timeline|la chronologie/la frise chronologique
turning point|le tournant
lifetime|toute une vie/la durée de vie
daylight saving time|l'heure d'été
leap year|l'année bissextile
to elapse|s'écouler/passer
to postpone|repousser/différer/ajourner
time flies|le temps passe vite/le temps file
to kill time|tuer le temps
in no time|en un rien de temps/en un clin d'œil
for the time being|pour le moment/pour l'instant
for good|pour de bon/définitivement
once and for all|une fois pour toutes
now and then|de temps en temps/de temps à autre
up to date|à jour
out of date|périmé/dépassé
long-standing|de longue date
bygone|révolu/d'antan
subsequent|ultérieur/suivant
upcoming|à venir/prochain
ongoing|en cours
the eve (of)|la veille
the following day|le lendemain
in due course|en temps voulu/le moment venu
time-consuming|chronophage/qui prend du temps
behind schedule|en retard sur le planning/en retard sur le calendrier
ahead of schedule|en avance sur le planning/en avance sur le calendrier
to make up for lost time|rattraper le temps perdu
it's high time|il est grand temps
day in, day out|jour après jour
time after time|maintes fois/à maintes reprises
` },
{ name: 'Sons, bruits & voix', words: `
sound wave|l'onde sonore
echo|l'écho
to echo|résonner/faire écho
deafening|assourdissant
muffled|étouffé/assourdi
shrill|strident/perçant
hoarse|enroué/rauque
high-pitched|aigu/haut perché
booming|tonitruant/retentissant
tone of voice|le ton
to clear one's throat|s'éclaircir la voix/se racler la gorge
to raise one's voice|hausser le ton/élever la voix
at the top of one's voice|à tue-tête
in a low voice|à voix basse/à mi-voix
to buzz|bourdonner
to creak|grincer
to squeak|couiner
to rustle|bruisser/froisser
to crackle|crépiter
to sizzle|grésiller
bang (noise)|le boum/la détonation
to slam (a door)|claquer
crash (noise)|le fracas
to jingle|tinter
to rattle|cliqueter/vibrer
to tick (clock)|faire tic-tac
to chime|sonner/carillonner
to roar|rugir/vrombir
to growl|grogner
to purr|ronronner
to hiss|siffler
to chirp|gazouiller/pépier
to croak|coasser
to neigh|hennir
to moo|meugler/mugir
to screech|crisser
to rumble|gronder
to gurgle|gargouiller
thud|le bruit sourd
to honk|klaxonner
to snore|ronfler
to sigh|soupirer
to gasp|haleter/avoir le souffle coupé
to groan|gémir
soundproof|insonorisé
tinnitus|les acouphènes
noise pollution|les nuisances sonores/la pollution sonore
din|le vacarme/le boucan
hubbub|le brouhaha
to bleat|bêler
to bray|braire
earplugs|les bouchons d'oreille
uproar|le tumulte/le tollé
` },
{ name: 'Lumière, couleurs & vue', words: `
daylight|la lumière du jour
sunbeam|le rayon de soleil
moonlight|le clair de lune
glow|la lueur/l'éclat
to glow|luire/rougeoyer
to sparkle|étinceler/pétiller
to twinkle|scintiller
to flicker|vaciller/trembloter
to flash|clignoter
to dazzle|éblouir
glare|l'éblouissement/la lumière aveuglante
to gleam|reluire
to shimmer|miroiter/chatoyer
spotlight|le projecteur
lighting|l'éclairage
darkness|l'obscurité/les ténèbres/le noir
pitch-dark|noir comme dans un four/plongé dans l'obscurité
dim|tamisé/peu éclairé
shadow|l'ombre
outline|le contour/la silhouette
reflection|le reflet
translucent|translucide
spectrum|le spectre
hue|la teinte
shade (of colour)|la nuance
glossy|brillant/glacé/laqué
matt/matte|mat
iridescent|irisé
faded|délavé/décoloré/passé
garish|criard/tape-à-l'œil
crimson|cramoisi/pourpre
scarlet|écarlate
maroon|bordeaux
navy blue|bleu marine
sky blue|bleu ciel
emerald green|vert émeraude
golden|doré
silvery|argenté
ivory|ivoire
reddish|rougeâtre
greenish|verdâtre
to turn pale|pâlir/blêmir
eyesight|la vue/la vision/l'acuité visuelle
short-sighted/nearsighted|myope
long-sighted/farsighted|hypermétrope
colour-blind/color-blind|daltonien
blind spot|l'angle mort
optical illusion|l'illusion d'optique
to the naked eye|à l'œil nu
light pollution|la pollution lumineuse
peripheral vision|la vision périphérique
hazy|brumeux/vaporeux
eye strain|la fatigue oculaire/la fatigue visuelle
` },
{ name: 'Verbes à particule (2)', words: `
to back down|reculer/faire marche arrière
to back out|se désister/se dédire
to blow up|exploser/faire sauter
to break in|entrer par effraction
to break out (war, fire)|éclater/se déclarer
to carry out|effectuer/mener à bien/exécuter
to catch up|rattraper son retard/combler son retard
to come across|tomber sur/trouver par hasard
to cut off|couper/isoler
to do without|se passer de
to drop by|passer/faire un saut
to end up|finir par/se retrouver
to fall apart|s'effondrer/tomber en morceaux
to get by|se débrouiller/s'en sortir
to get rid of|se débarrasser de
to give away (a secret)|trahir/divulguer
to give in|capituler/s'avouer vaincu/plier
to go off (alarm)|sonner/se déclencher
to go over|revoir/passer en revue
to hand out|distribuer
to hold back|retenir/se retenir
to hold up (delay)|retarder/bloquer
to keep up with|suivre le rythme de/se maintenir au niveau de
to lay off|licencier/mettre au chômage
to leave out|omettre/laisser de côté
to let down|décevoir/faire faux bond à
to look down on|mépriser/regarder de haut
to look into|se pencher sur/enquêter sur
to look up (a word)|chercher/consulter
to look up to|admirer/respecter
to make up for|compenser/rattraper
to move on|passer à autre chose/tourner la page
to pass away|décéder/mourir
to put out (a fire)|éteindre
to put up (a guest)|héberger/loger
to stand out|se démarquer/ressortir
to take over|prendre la relève de/prendre le contrôle de
to take up (a hobby)|se mettre à
to turn out|s'avérer/se révéler
to wear out|user/épuiser
to turn into|se transformer en/se changer en
to show up|se montrer/faire son apparition
to settle down|se ranger/se fixer
to clear up (weather)|s'éclaircir/se dégager
to eat out|aller au restaurant/manger dehors
to keep on|continuer à/ne pas arrêter de
to knock out|assommer/mettre K.-O.
to let in|laisser entrer
to see off|raccompagner/accompagner
to think over|réfléchir à
to put down (criticize)|rabaisser/dénigrer
to get round to|trouver le temps de
` },
{ name: 'Verbes à particule (3)', words: `
to bring about|provoquer/entraîner
to fall through|tomber à l'eau/capoter
to rule out|exclure/écarter
to make out|distinguer/discerner/déchiffrer
to call for|réclamer/appeler à
to come down with (an illness)|attraper/couver
to cut down on|limiter/diminuer/consommer moins de
to get away with|s'en tirer impunément/s'en tirer à bon compte
to boil down to|se résumer à/revenir à
to bottle up|refouler/garder pour soi
to brush up on|se remettre à niveau en/rafraîchir/dérouiller
to crack down on|sévir contre/réprimer
to die out|s'éteindre/disparaître peu à peu
to draw up|rédiger/établir/dresser
to dwell on|ressasser/ne cesser de penser à
to fend off|repousser/parer
to fizzle out|tourner court/faire long feu
to iron out|aplanir/gommer
to jot down|noter/griffonner
to lash out (at)|s'en prendre violemment à/se déchaîner contre
to live up to|être à la hauteur de
to opt out|se désinscrire/choisir de ne pas participer
to phase out|supprimer progressivement/abandonner progressivement
to pin down|cerner/définir précisément
to play down|minimiser
to pore over|étudier en détail/se plonger dans/éplucher
to shrug off|faire fi de/ne pas se formaliser de/ignorer
to sift through|passer au crible/trier
to single out|désigner/montrer du doigt/mettre à part
to size up|jauger/prendre la mesure de
to sound out|sonder/tâter le terrain auprès de
to spell out|expliquer clairement/mettre les points sur les i
to stamp out|éradiquer/enrayer
to stave off|conjurer/éloigner
to step in|intervenir/s'interposer
to stem from|provenir de/découler de
to tone down|atténuer/modérer/adoucir
to bail out|renflouer/tirer d'affaire
to bank on|miser sur/tabler sur
to drag on|s'éterniser/traîner en longueur
to gloss over|passer sous silence/glisser sur/escamoter
to mull over|réfléchir longuement à/ruminer/mûrir
to pick on|chercher des noises à/s'acharner sur/persécuter
to piece together|reconstituer
to settle for|se contenter de
to swear by|ne jurer que par
to talk into|convaincre de/persuader de
to talk out of|dissuader de
to wear off|se dissiper/s'estomper
to wipe out|anéantir/rayer de la carte
to egg on|pousser à/monter la tête à
to stir up|attiser/fomenter
to frown upon|désapprouver/voir d'un mauvais œil
` },
{ name: 'Expressions idiomatiques (1)', words: `
a chip off the old block|le digne fils de son père/le portrait craché de son père
it's a piece of cake|c'est du gâteau/c'est simple comme bonjour
to cost an arm and a leg|coûter les yeux de la tête/coûter une fortune
to hit the nail on the head|mettre le doigt dessus/viser juste
to let the cat out of the bag|vendre la mèche
to kill two birds with one stone|faire d'une pierre deux coups
once in a blue moon|tous les trente-six du mois/très rarement
to beat around the bush/to beat about the bush|tourner autour du pot
to be under the weather|ne pas être dans son assiette/être patraque
to pull someone's leg|faire marcher/mener en bateau
to spill the beans|cracher le morceau/tout déballer
to call it a day|en rester là/s'arrêter là
to bite off more than one can chew|avoir les yeux plus gros que le ventre
the ball is in your court|la balle est dans ton camp
to sit on the fence|ne pas prendre parti/ménager la chèvre et le chou
when pigs fly|quand les poules auront des dents
it's raining cats and dogs|il pleut des cordes/il pleut à verse
to be over the moon|être aux anges/être sur un petit nuage
to add insult to injury|pour couronner le tout/remuer le couteau dans la plaie
to be in hot water|être dans le pétrin/être dans de beaux draps
to get cold feet|se dégonfler/prendre peur
to burn the midnight oil|travailler tard dans la nuit/veiller tard
to go the extra mile|se surpasser/faire un effort supplémentaire
to cut corners|bâcler/rogner sur la qualité
to steal the show|voler la vedette
to make ends meet|joindre les deux bouts
to turn a blind eye|fermer les yeux/faire semblant de ne pas voir
to be all ears|être tout ouïe
to bite the bullet|serrer les dents/prendre son courage à deux mains
the last straw|la goutte d'eau qui fait déborder le vase/le comble
a blessing in disguise|un mal pour un bien
speak of the devil|quand on parle du loup
to take it with a pinch of salt|prendre avec des pincettes
to be a pain in the neck|être casse-pieds/être une plaie
to pull strings|faire jouer ses relations/avoir le bras long
to play it by ear|improviser/aviser
to be in the same boat|être dans la même galère
to go back to square one|repartir de zéro/revenir à la case départ
to have a lot on one's plate|avoir du pain sur la planche
to miss the boat|rater le coche
to throw in the towel|jeter l'éponge
to bark up the wrong tree|faire fausse route/se tromper de cible
to sleep like a log|dormir comme une souche/dormir comme un loir
to make a mountain out of a molehill|en faire tout un fromage/en faire toute une histoire
to be on the ball|avoir l'esprit vif/être réactif/être au taquet
to flog a dead horse|s'acharner en vain/perdre sa salive
to sell like hot cakes|se vendre comme des petits pains
out of the blue|à l'improviste/sans crier gare/de nulle part
to put one's foot in it|mettre les pieds dans le plat/faire une gaffe
to get up on the wrong side of the bed|se lever du pied gauche
to have bigger fish to fry|avoir d'autres chats à fouetter
to put the cart before the horse|mettre la charrue avant les bœufs
` },
{ name: 'Expressions idiomatiques (2)', words: `
to see eye to eye|voir les choses du même œil/être d'accord
to have a sweet tooth|aimer les sucreries/avoir un faible pour le sucré
to jump the gun|griller les étapes/agir trop vite
no use crying over spilt milk|ce qui est fait est fait/inutile de revenir là-dessus
to have butterflies in one's stomach|avoir le trac/avoir l'estomac noué
to feel blue|avoir le cafard/avoir le blues
to beat someone to it|prendre de vitesse/devancer
to go down the drain|partir en fumée/être gaspillé
to have second thoughts|se raviser/avoir des doutes
to get out of hand|dégénérer/devenir incontrôlable
to know the ropes|connaître les ficelles/connaître la musique
to be a dime a dozen|courir les rues/il y en a à la pelle
to be up in the air|être en suspens/être incertain
to let sleeping dogs lie|ne pas réveiller le chat qui dort
to be in the dark|ne pas être au courant/être dans le flou
to face the music|assumer les conséquences/payer les pots cassés
to have a bone to pick with someone|avoir un compte à régler avec quelqu'un
to rub someone the wrong way|prendre à rebrousse-poil/hérisser
to be the apple of someone's eye|être la prunelle de ses yeux
to get the hang of it|prendre le coup/prendre le coup de main/s'y faire
to be on thin ice|être sur un terrain glissant/être sur la corde raide
to walk on eggshells|marcher sur des œufs
to feel like a fish out of water|ne pas être dans son élément
to hit the roof|piquer une crise/piquer une colère
a storm in a teacup|une tempête dans un verre d'eau
to cut to the chase|aller droit au but/en venir au fait
to give someone the cold shoulder|battre froid à quelqu'un/snober
to let off steam|se défouler/évacuer la pression
to keep a low profile|faire profil bas/se faire discret
to take the plunge|se jeter à l'eau/sauter le pas
to go with the flow|suivre le mouvement/se laisser porter
to call the shots|mener la danse/faire la loi
to pay through the nose|payer le prix fort/payer une fortune
like two peas in a pod|comme deux gouttes d'eau
to rack one's brains|se creuser la tête/se creuser la cervelle
to wrap someone around one's little finger|mener quelqu'un par le bout du nez
to be at one's wits' end|ne plus savoir à quel saint se vouer/être à bout
to tie the knot|se passer la bague au doigt/convoler
the elephant in the room|le sujet tabou/le problème qu'on évite
to bend over backwards|se mettre en quatre/se plier en quatre
to be all thumbs|avoir deux mains gauches
to have itchy feet|avoir la bougeotte
to hit the jackpot|décrocher le gros lot/toucher le jackpot
to buy a pig in a poke|acheter chat en poche
to steal someone's thunder|couper l'herbe sous le pied à quelqu'un
by the skin of one's teeth|de justesse/d'un cheveu
to throw a spanner in the works|mettre des bâtons dans les roues
a white lie|un pieux mensonge
the black sheep|le mouton noir/la brebis galeuse
to have the upper hand|avoir le dessus
to twist someone's arm|forcer la main à quelqu'un
to rain on someone's parade|jouer les trouble-fête/gâcher la fête
to bring home the bacon|faire bouillir la marmite
` },
{ name: 'Faux amis (2)', words: `
abusive|injurieux/violent/maltraitant
actual|réel/effectif
affluent|aisé/fortuné
agony|la douleur atroce/le supplice
candid|franc/sincère
caution|la prudence/la précaution
chandelier|le lustre
comprehensive|complet/exhaustif
concurrent|simultané
to dispose of|se défaire de/éliminer
engaged (to be married)|fiancé
eventual|final/ultime
exciting|passionnant/palpitant
fastidious|méticuleux/pointilleux/tatillon
formidable|redoutable
grief|le chagrin/le deuil
inconvenient|peu pratique/inopportun/malcommode
inhabited|habité
intoxicated|ivre/en état d'ébriété
lunatic|le cinglé/le dément
miserable|malheureux/déprimé
phrase|l'expression/la locution
proper|convenable/digne de ce nom/comme il faut
relevant|pertinent
route|l'itinéraire
sympathy|la compassion/les condoléances
terrific|génial/formidable
truculent|belliqueux/hargneux
vicious|brutal/cruel/haineux
dramatic|spectaculaire/considérable
jolly|joyeux/gai/jovial
petulant|irritable/boudeur
to divert|détourner/dévier
pathetic|pitoyable/lamentable
patron (of the arts)|le mécène
lard|le saindoux
marmalade|la confiture d'agrumes/la confiture d'oranges
scholar|l'érudit/le savant
undertaker|l'entrepreneur de pompes funèbres/le croque-mort
vacancy|le poste vacant/la chambre libre
vest (UK)|le maillot de corps/le débardeur
to retire|prendre sa retraite
resignation|la démission
crayon|le crayon de cire/la craie grasse
fatality|le mort/la perte humaine
cargo|la cargaison
lame|boiteux/piètre
journal (academic)|la revue spécialisée/la revue scientifique
crude|rudimentaire/sommaire/brut
complacent|trop sûr de soi/qui se repose sur ses lauriers
genial|cordial/affable
tuxedo|le smoking
facilities|les installations/les infrastructures
` },
{ name: 'Mots soutenus & formels', words: `
to endeavour/to endeavor|s'efforcer de/tâcher de
to ascertain|déterminer/s'assurer de/constater
to deem|juger/tenir pour/considérer comme
to bestow|conférer/accorder/décerner
to cease|cesser/prendre fin
to reside|résider/être domicilié
to commence|débuter/entamer
to procure|se procurer/acquérir
to beseech|implorer/supplier
to bequeath|léguer
to avail oneself of|se prévaloir de/faire usage de
to concur|souscrire/être du même avis
to construe|interpréter
to forgo|se priver de/renoncer à
to refrain from|s'abstenir de/se garder de
to impede|entraver/gêner
to emulate|imiter/rivaliser avec
to heed|prêter l'oreille à/prendre garde à
to preclude|rendre impossible/interdire
to relinquish|se dessaisir de/abandonner
to rescind|abroger/révoquer
to supersede|supplanter/se substituer à
to warrant|justifier/légitimer
to abhor|abhorrer/exécrer/avoir en horreur
to acquiesce|acquiescer/consentir
to admonish|réprimander/admonester
to impart|transmettre/communiquer
to solicit|solliciter/requérir
to transpire|s'ébruiter/se savoir
henceforth|désormais/dorénavant
hitherto|jusqu'alors/jusque-là
thereby|ainsi/de ce fait
notwithstanding|nonobstant/en dépit de
forthwith|sur-le-champ/séance tenante
albeit|encore que/même si
attire|la tenue
beverage|la boisson
abode|la demeure/le domicile
deceased|défunt/décédé
commendable|louable
conducive to|propice à/favorable à
tantamount to|équivalent à/qui équivaut à
erstwhile|d'autrefois/de jadis
salient|saillant/marquant
demise|la disparition/la fin
to apprise|informer/mettre au courant
to expedite|activer/hâter
to convene|convoquer/se réunir
to peruse|lire attentivement/compulser
to vindicate|disculper/donner raison à
whereby|par lequel/selon lequel
unbeknownst to|à l'insu de
aforementioned|susmentionné/précité
` },
{ name: 'Anglais familier', words: `
to be broke|être fauché/être à sec
bloke (UK)|le mec/le type
mate (UK)|le pote/le copain
brat|le sale gosse/le morveux
booze|l'alcool/la picole/la bibine
to chill out|se poser/décompresser
awesome|super/trop bien/d'enfer
lousy|nul/minable/naze
gross|dégueu/dégoûtant
nerd|l'intello/le geek
to screw up|foirer/se planter/merder
to goof around|faire l'idiot/faire l'andouille
to hit the sack|aller au pieu/se pieuter
to grab a bite|manger un morceau/casser la croûte
to pig out|s'empiffrer/se goinfrer
grub|la bouffe
rip-off|l'arnaque
to be loaded|être plein aux as/être blindé
knackered (UK)|crevé/lessivé/claqué
hammered|bourré/pété/torché
to freak out|paniquer/flipper/péter les plombs
gutted (UK)|dégoûté/écœuré
no worries|pas de souci/t'inquiète
gobsmacked (UK)|sidéré/scotché/estomaqué
I don't get it|je ne pige pas/je ne capte pas
it sucks|ça craint/c'est nul
to nick (UK)|piquer/faucher
to dump (a partner)|larguer/plaquer
to have a crush on|avoir le béguin pour/craquer pour
to chat up|draguer
wimp|la mauviette/la poule mouillée
jerk|l'abruti/le crétin
weirdo|le zarbi/le tordu
couch potato|le pantouflard/la larve
killjoy|le rabat-joie/le trouble-fête
show-off|le frimeur/le m'as-tu-vu
loo (UK)|les WC/le petit coin
hassle|la galère/la prise de tête
bonkers|dingue/maboul/timbré
dough|le fric/le blé/la thune
cheesy|ringard/cucul/kitsch
posh (UK)|chic/huppé/BCBG
dodgy (UK)|louche/douteux/craignos
to kick the bucket|casser sa pipe/passer l'arme à gauche
to be pissed off|être furax/être en rogne
to slag off (UK)|casser du sucre sur le dos de/débiner
to suck up to|lécher les bottes à/fayoter
to bunk off (UK)|sécher les cours
hooked on|accro à
chuffed (UK)|ravi/content comme tout
to wing it|faire au pif/y aller au feeling
the munchies|la fringale/un petit creux
cop|le flic
` },
{ name: 'Collocations (make / do / take / get…)', words: `
to make a decision|prendre une décision
to make a mistake|faire une erreur/se tromper
to make progress|faire des progrès
to make a living|gagner sa vie
to make a fuss|faire des histoires/faire du foin
to make room|faire de la place
to make a difference|changer les choses/faire la différence
to make the most of|profiter au maximum de/tirer le meilleur parti de
to make do with|faire avec/s'accommoder de
to make a complaint|faire une réclamation/déposer une plainte
to make a point of|tenir à/mettre un point d'honneur à
to make headway|gagner du terrain/faire des avancées
to do one's best|faire de son mieux
to do someone a favour/to do someone a favor|rendre service à quelqu'un
to do harm|nuire/faire du tort
to do one's hair|se coiffer
to do justice to|rendre justice à/faire honneur à
to do the trick|faire l'affaire
to take a break|faire une pause
to take a nap|faire la sieste/piquer un somme
to take place|avoir lieu/se dérouler
to take part in|participer à/prendre part à
to take advantage of|profiter de/tirer parti de
to take into account|prendre en compte/tenir compte de
to take responsibility|assumer la responsabilité/prendre ses responsabilités
to take a stand|prendre position
to take offence/to take offense|se vexer/s'offusquer/mal le prendre
to take for granted|tenir pour acquis/considérer comme acquis
to take pity on|avoir pitié de/prendre en pitié
to take a hint|comprendre l'allusion/saisir le message
to take turns|se relayer/faire à tour de rôle
to take its toll|peser lourd/laisser des traces
to get the better of|prendre le dessus sur/avoir raison de
to get even|se venger/prendre sa revanche
to get a word in edgeways/to get a word in edgewise|placer un mot/en placer une
to get one's own way|arriver à ses fins/obtenir gain de cause
to get on someone's nerves|taper sur les nerfs/porter sur les nerfs
to get the sack|se faire virer/se faire renvoyer
to get a grip|se ressaisir/se reprendre
to catch fire|prendre feu
to break the news|annoncer la nouvelle
to come true|se réaliser
to have a word with|toucher un mot à/dire deux mots à
to set an example|donner l'exemple
to make a profit|réaliser un bénéfice/faire du bénéfice
to make a killing|se faire un fric fou/faire fortune
to make a scene|faire une scène/faire un esclandre
to do damage|causer des dégâts/faire des dégâts
to take charge|prendre les choses en main/prendre la direction
to catch someone's eye|attirer le regard/taper dans l'œil
to draw the line|fixer une limite/dire stop
to strike a balance|trouver un équilibre/trouver le juste milieu
to meet a deadline|respecter un délai/tenir les délais
` },
{ name: 'Prépositions & locutions', words: `
according to|selon/d'après
apart from|à part/mis à part
as for|quant à
with regard to|en ce qui concerne/s'agissant de
regarding|concernant/au sujet de
on behalf of|au nom de/de la part de
in favour of/in favor of|en faveur de/pour
in charge of|responsable de/chargé de
in terms of|en termes de/sur le plan de
in addition to|outre/en plus de
due to|en raison de/dû à
thanks to|grâce à
by means of|au moyen de/par le biais de
in the event of|en cas de
on the verge of|au bord de/à deux doigts de
at the expense of|aux dépens de/au détriment de
for the sake of|pour le bien de/dans l'intérêt de/par égard pour
in the wake of|dans le sillage de/à la suite de
on top of that|par-dessus le marché/qui plus est/en prime
ahead of|en avance sur/en amont de
alongside|aux côtés de/parallèlement à
amid/amidst|au milieu de/parmi
beneath|sous/au-dessous de
throughout|tout au long de/d'un bout à l'autre de
towards/toward|vers/envers
beyond|au-delà de/par-delà
regardless of|indépendamment de/quel que soit/sans tenir compte de
in light of|à la lumière de/compte tenu de
given|étant donné/vu
in return for|en échange de/en contrepartie de
out of reach|hors de portée/hors d'atteinte
at random|au hasard
in vain|en vain/pour rien
on the whole|dans l'ensemble/somme toute
by far|de loin
out of the question|hors de question
by no means|en aucun cas/nullement
as opposed to|par opposition à/plutôt que
unlike|contrairement à/à la différence de
save for|hormis/à l'exception de
by dint of|à force de
for want of|faute de
by virtue of|en vertu de
on the grounds that|au motif que/sous prétexte que
provided that|à condition que/pourvu que
as long as|tant que/du moment que
in case|au cas où
as if/as though|comme si
in the face of|face à/confronté à
at a loss|perplexe/désorienté
at the outset|au départ/d'emblée/dès le début
in lieu of|en lieu et place de/à la place de
in keeping with|dans l'esprit de/en accord avec
` },
{ name: 'Affaires & négociation (avancé)', words: `
bargaining power|le pouvoir de négociation/le rapport de force
leverage|le levier/le moyen de pression
stakeholder|la partie prenante
merger|la fusion
takeover|le rachat/la prise de contrôle
joint venture|la coentreprise
to strike a deal|conclure un marché/passer un accord
counteroffer|la contre-proposition/la contre-offre
deal-breaker|le point bloquant/la condition rédhibitoire
common ground|le terrain d'entente
to drive a hard bargain|être dur en affaires/négocier âprement
deadlock|l'impasse/le point mort
to reach an agreement|parvenir à un accord/trouver un accord
to renege on|revenir sur/ne pas honorer
terms and conditions|les conditions générales/les modalités
non-disclosure agreement|l'accord de confidentialité
due diligence|l'audit préalable/la vérification préalable
benchmark|la référence/le point de repère
cash flow|la trésorerie/les flux de trésorerie
overheads|les frais généraux
break-even point|le seuil de rentabilité
to outsource|externaliser/sous-traiter
to downsize|réduire les effectifs/dégraisser
to streamline|rationaliser/simplifier
to pitch (an idea)|présenter/défendre
track record|le bilan/les antécédents/le parcours
call for tenders|l'appel d'offres
bid (offer)|la soumission/l'enchère
to outbid|surenchérir sur
venture capital|le capital-risque
ballpark figure|l'ordre de grandeur/l'estimation approximative
to touch base|faire le point/reprendre contact
to win over|rallier/gagner à sa cause
to meet someone halfway|couper la poire en deux/faire un compromis
hidden agenda|les intentions cachées/l'arrière-pensée
to call someone's bluff|prendre au mot/mettre au défi
leeway|la marge de manœuvre
to undercut|casser les prix/vendre moins cher que
to corner the market|accaparer le marché
golden handshake|le parachute doré/la prime de départ
down payment|l'acompte/les arrhes
kickback|le dessous-de-table/la rétrocommission
to waive (a fee)|exonérer de/faire grâce de
to stall|faire traîner/gagner du temps
to sweeten the deal|rendre l'offre plus alléchante
take it or leave it|c'est à prendre ou à laisser
to play hardball|jouer la fermeté/employer la manière forte
non-starter|la proposition irrecevable/l'idée vouée à l'échec
to seal the deal|conclure l'affaire/emporter le morceau
fine print|les petits caractères
the bottom line|l'essentiel/le fin mot de l'histoire
` },
{ name: 'Débat & argumentation', words: `
claim|l'affirmation/l'allégation
rebuttal|la réfutation
stance|la position/l'attitude/le positionnement
to contend|faire valoir/arguer
to substantiate|étayer/corroborer
to debunk|démystifier/démonter/discréditer
proponent|le partisan/le défenseur
pros and cons|le pour et le contre
upside|l'avantage/le bon côté
on the one hand|d'une part
on the other hand|d'autre part/en revanche
by contrast|à l'inverse/par contraste
furthermore|de surcroît/par ailleurs
admittedly|certes/il faut reconnaître que
arguably|sans doute/on peut soutenir que
undeniably|indéniablement/incontestablement
to some extent|dans une certaine mesure
in a nutshell|en un mot/en bref
to jump to conclusions|tirer des conclusions hâtives
to play devil's advocate|se faire l'avocat du diable
to agree to disagree|rester chacun sur ses positions
you have a point|tu n'as pas tort/ce n'est pas faux
beside the point|hors sujet/là n'est pas la question
to make a case for|plaider pour/plaider en faveur de
sound (argument)|valable/fondé
irrelevant|hors de propos/sans rapport
debatable|discutable/contestable
by and large|en gros/grosso modo
it goes without saying|il va sans dire/cela va de soi
the crux of the matter|le nœud du problème/le cœur du sujet
food for thought|matière à réflexion
to stand one's ground|ne pas lâcher pied/tenir ferme
to hinge on|reposer sur/être conditionné par
to sidestep|éluder/esquiver/contourner
to nitpick|chipoter/couper les cheveux en quatre
slippery slope|la pente glissante/l'engrenage
to counter|contrer/riposter
controversial|controversé/polémique
contentious|litigieux/sujet à controverse
to digress|s'écarter du sujet/faire une digression
consequently|en conséquence/dès lors
to cherry-pick|choisir à sa convenance/ne retenir que ce qui arrange
conversely|inversement/réciproquement
to put it bluntly|pour parler franchement/pour dire les choses crûment
rationale|la justification/la logique
train of thought|le fil de la pensée/le fil des idées
untenable|intenable/indéfendable
watertight|inattaquable/imparable
groundless|sans fondement/infondé
bone of contention|la pomme de discorde
the other side of the coin|le revers de la médaille
all things considered|tout bien considéré/tout compte fait
last but not least|enfin et surtout/le dernier mais non le moindre
` },
{ name: 'Caractère & émotions intenses', words: `
to seethe|bouillir de rage/enrager
to fume|fulminer/rager
livid|furibond/blême de colère
incensed|ulcéré/exaspéré/outré
enraged|fou de rage/enragé
fury|la fureur/la furie
to bear a grudge|garder rancune/avoir une dent contre
spiteful|mesquin/malveillant
elation|l'allégresse/l'exaltation/la jubilation
bliss|la félicité/le bonheur parfait
jubilant|exultant/triomphant/en liesse
overjoyed|fou de joie/comblé
rapture|le ravissement/le transport
appalled|consterné/horrifié/atterré
petrified|pétrifié/mort de peur
panic-stricken|pris de panique/affolé
anguish|l'angoisse/le tourment/la détresse
despondent|abattu/découragé/démoralisé
heartbroken|inconsolable/au cœur brisé
devastated|effondré/dévasté/anéanti
distraught|éperdu/désemparé/fou d'inquiétude
overwhelmed|submergé/dépassé
mortified|mort de honte/mortifié
to gloat|jubiler/savourer sa victoire
guilt-ridden|rongé par la culpabilité
loathing|l'aversion/la haine viscérale
infatuation|l'engouement/la toquade
quick-tempered|soupe au lait/coléreux/irascible
hot-headed|impétueux/tête brûlée/emporté
volatile|explosif/instable
ruthless|impitoyable/sans pitié
heartless|sans cœur/insensible
steadfast|inébranlable/indéfectible
unflappable|imperturbable/flegmatique
to fly off the handle|sortir de ses gonds/péter un câble
to burst into tears|fondre en larmes
to be beside oneself|être hors de soi
outburst|l'éclat/l'accès de colère/le coup de sang
pent-up|refoulé/contenu
harrowing|poignant/éprouvant/déchirant
to fret|se tracasser/se faire du mauvais sang
to crave|avoir une envie folle de/brûler d'envie de
conceited|imbu de soi-même/plein de soi-même
haughty|hautain/altier
sullen|renfrogné/maussade
crestfallen|dépité/déconfit
scornful|méprisant/dédaigneux
outrage|l'indignation/le scandale
to go berserk|devenir fou furieux/se déchaîner
to choke up|avoir la gorge nouée/être ému aux larmes
heart-wrenching|à fendre l'âme/bouleversant
fiery|fougueux/ardent
headstrong|entêté/qui n'en fait qu'à sa tête
` },
{ name: 'Nuances : dire, regarder, marcher, rire…', words: `
to mutter|grommeler/maugréer
to mumble|marmonner/bredouiller
to blurt out|laisser échapper/dire sans réfléchir
to snap (at someone)|rembarrer/parler sèchement
to drawl|parler d'une voix traînante/traîner sur les mots
to rant|déblatérer/tempêter/pester
to bellow|beugler/brailler/mugir
to shriek|pousser un cri perçant/glapir
to chatter|bavarder/jacasser
to stare|fixer/dévisager
to glance|jeter un coup d'œil
to gaze|contempler/regarder longuement
to glimpse|entrevoir/apercevoir
to peer|scruter/regarder attentivement
to peek|regarder furtivement/jeter un œil en douce
to glare|foudroyer du regard/lancer un regard noir
to squint|plisser les yeux
to gape|rester bouche bée/regarder bouche bée
to ogle|reluquer/lorgner
to scan|parcourir des yeux/balayer du regard
to stroll|flâner/se balader
to wander|errer/vagabonder
to stride|marcher à grands pas/avancer à grandes enjambées
to stagger|tituber/chanceler
to stumble|trébucher
to limp|boiter/boitiller
to tiptoe|marcher sur la pointe des pieds
to trudge|marcher péniblement/se traîner
to amble|déambuler/aller d'un pas tranquille
to shuffle|traîner les pieds
to strut|se pavaner
to waddle|se dandiner
to pace|faire les cent pas
to giggle|glousser/rire bêtement
to chuckle|rire tout bas/rire sous cape
to snigger/to snicker|ricaner
to guffaw|s'esclaffer/rire à gorge déployée
to roar with laughter|rire aux éclats/hurler de rire
to burst out laughing|éclater de rire
to smirk|sourire d'un air narquois/sourire en coin
to grin|sourire jusqu'aux oreilles/avoir un large sourire
to sneer|sourire avec mépris/se moquer
to sob|sangloter
to weep|verser des larmes
to whimper|gémir/pleurnicher
to nibble|grignoter
to scowl|se renfrogner/lancer un regard mauvais
to creep|avancer à pas de loup/se glisser
to hobble|clopiner
to cackle|caqueter/ricaner bruyamment
to titter|pouffer/rire nerveusement
to beam|rayonner/être radieux
to babble|babiller/bafouiller
` },
{ name: 'Vocabulaire littéraire', words: `
to yearn for|aspirer à/languir après/brûler de
to languish|languir/croupir
to forsake|délaisser/renier
to beckon|faire signe/appeler d'un geste
to slumber|sommeiller/dormir paisiblement
to tread|fouler/poser le pied
to vanquish|vaincre/terrasser
to lament|déplorer/se lamenter sur
to revel in|se délecter de/savourer
to quiver|frémir/trembloter
to cower|se recroqueviller/se tapir
to shudder|frissonner/tressaillir
to wreak havoc|semer le chaos/faire des ravages
gloom (darkness)|la pénombre/l'obscurité
solace|le réconfort/la consolation
abyss|l'abîme/le gouffre
foe|l'ennemi juré/l'adversaire
steed|le destrier/le coursier
countenance|la mine/la physionomie/les traits
hearth|l'âtre/le foyer
glade|la clairière
brook|le ruisseau
woe|le malheur/les tourments
wrath|le courroux/l'ire
plight|le sort/la situation désespérée
strife|la discorde/les conflits
valour/valor|la bravoure/la vaillance
lull|l'accalmie
shroud|le linceul/le voile
respite|le répit/le sursis
forlorn|esseulé/triste et seul
ethereal|éthéré/aérien/irréel
desolate|désert/lugubre/abandonné
eerie|inquiétant/sinistre
uncanny|troublant/étonnant/mystérieux
ominous|menaçant/de mauvais augure
gaunt|émacié/décharné
wan|blafard/blême/hâve
haggard|aux traits tirés/défait/hagard
unfathomable|insondable/impénétrable
listless|apathique/amorphe
treacherous|traître/perfide
to hasten|se hâter/presser le pas
to swoon|se pâmer/défaillir
maiden|la jeune fille/la demoiselle
tryst|le rendez-vous galant
kin|la parenté/les siens
throng|la multitude/la cohue
mirth|la gaieté/l'hilarité
whim|la lubie/la fantaisie
spellbound|envoûté/captivé
languid|langoureux/alangui
` },
{ name: 'Mots pièges & orthographe difficile', words: `
address|l'adresse
independent|indépendant
manoeuvre/maneuver|la manœuvre
rhythm|le rythme
committee|le comité
separate|séparé/distinct
definitely|sans aucun doute/assurément/absolument
to affect|affecter/influer sur
stationary|immobile/à l'arrêt
principle|le principe
licence/license|le permis/la licence
breath|le souffle/l'haleine/la respiration
to lay|poser/étendre
economical|économe/économique
mischievous|espiègle/malicieux
maintenance|l'entretien/la maintenance
privilege|le privilège
cemetery|le cimetière
conscientious|consciencieux
dilemma|le dilemme
to exaggerate|exagérer
to harass|harceler
noticeable|perceptible/visible/notable
threshold|le seuil
aggressive|agressif
grammar|la grammaire
ecstasy|l'extase
whether|si
aloud|à voix haute/tout haut
everyday|quotidien/de tous les jours
to desert|déserter/abandonner
though|quand même/malgré tout
to misspell|mal orthographier/faire une faute d'orthographe
desperate|désespéré
development|le développement
medieval|médiéval
hierarchy|la hiérarchie
humorous|humoristique/plein d'humour
gauge|la jauge
calendar|le calendrier
rhyme|la rime
honour/honor|l'honneur
yacht|le yacht
pneumonia|la pneumonie
embarrassment|la gêne/l'embarras
colonel|le colonel
knuckle|la jointure/l'articulation du doigt
committed|engagé/dévoué
to withhold|dissimuler/refuser de communiquer
occurrence|l'occurrence/le fait
parallel|parallèle
vacuum (physics)|le vide
foreign|étranger
` },
];
