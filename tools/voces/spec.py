# Clips del copiloto: clave -> (texto español, texto inglés). Las claves las usa el juego.
NUM_ES=['','uno','dos','tres','cuatro','cinco','seis']
NUM_EN=['','one','two','three','four','five','six']
DIST_ES={40:'cuarenta',50:'cincuenta',60:'sesenta',70:'setenta',80:'ochenta',90:'noventa',100:'cien',110:'ciento diez',120:'ciento veinte',130:'ciento treinta',140:'ciento cuarenta',150:'ciento cincuenta',160:'ciento sesenta',170:'ciento setenta',180:'ciento ochenta',190:'ciento noventa',200:'doscientos'}
DIST_EN={40:'forty',50:'fifty',60:'sixty',70:'seventy',80:'eighty',90:'ninety',100:'one hundred',110:'one ten',120:'one twenty',130:'one thirty',140:'one forty',150:'one fifty',160:'one sixty',170:'one seventy',180:'one eighty',190:'one ninety',200:'two hundred'}
CLIPS={}
for s in range(1,7):
  CLIPS[f'L{s}']=(f'Izquierda {NUM_ES[s]}.',f'Left {NUM_EN[s]}.')
  CLIPS[f'R{s}']=(f'Derecha {NUM_ES[s]}.',f'Right {NUM_EN[s]}.')
CLIPS.update({
 'HL':('Horquilla izquierda.','Hairpin left.'),
 'HR':('Horquilla derecha.','Hairpin right.'),
 'long':('Larga.','Long.'),
 'grav':('Con grava.','Gravel inside.'),
 'wIce':('Con hielo.','On ice.'),
 'wSnow':('Con nieve.','On snow.'),
 'ice':('¡Hielo!','Ice!'),
 'snow':('¡Nieve!','Snow!'),
 'jump':('Salto.','Jump.'),
 'bigJump':('¡Salto grande!','Big jump!'),
 'crest':('Rasante.','Crest.'),
 'caution':('¡Ojo!','Caution!'),
 'chain':('Para...','Into...'),
 'go':('¡Vamos!','Go, go, go!'),
 'finish':('¡Meta! Buen tramo, muy bien.','Finish! Good stage, well done.'),
 'record':('¡Meta! ¡Y nuevo récord, vamos!','Finish! And that is a new record, come on!'),
 'rally':('¡Meta! Rally completado. ¡Enhorabuena, campeón!','Finish! Rally complete. Congratulations, champion!'),
 'champ':('¡Meta! ¡Somos campeones del mundo! ¡Increíble!','Finish! We are world champions! Incredible!'),
 'champEnd':('¡Meta! Campeonato terminado. ¡Buen trabajo!','Finish! Championship over. Good job!'),
})
for d in DIST_ES: CLIPS[f'd{d}']=(DIST_ES[d].capitalize()+'.',DIST_EN[d].capitalize()+'.')
if __name__=='__main__': print(len(CLIPS),'clips'); [print(k,v) for k,v in CLIPS.items()]

# Uniones en español ("para" + lo siguiente) en un solo clip. La clave conserva la "y" de antes porque es la que busca el juego
CHAIN_ES={}
for s_ in range(1,7):
  CHAIN_ES[f'yL{s_}']=f'Para izquierda {NUM_ES[s_]}.'
  CHAIN_ES[f'yR{s_}']=f'Para derecha {NUM_ES[s_]}.'
CHAIN_ES.update({'yHL':'Para horquilla izquierda.','yHR':'Para horquilla derecha.','yjump':'Para salto.','ybigJump':'Para salto grande.','ycrest':'Para rasante.','tun':'Túnel.','ytun':'Para túnel.'})

# Uniones en inglés ("into" + lo siguiente), también en un solo clip y con las mismas claves
CHAIN_EN={}
for s_ in range(1,7):
  CHAIN_EN[f'yL{s_}']=f'Into left {NUM_EN[s_]}.'
  CHAIN_EN[f'yR{s_}']=f'Into right {NUM_EN[s_]}.'
CHAIN_EN.update({'yHL':'Into hairpin left.','yHR':'Into hairpin right.','yjump':'Into jump.','ybigJump':'Into big jump.','ycrest':'Into crest.','tun':'Tunnel.','ytun':'Into tunnel.'})
