'use strict';
/* =====================================================================
   Vocabulaire anglais : 30 niveaux d’une cinquantaine de mots.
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
];
