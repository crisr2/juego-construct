const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Behaviors.destroy,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.CreateObject,
		C3.Plugins.Sprite.Cnds.IsOverlapping,
		C3.Plugins.Sprite.Cnds.IsOutsideLayout
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{DesplazarHasta: 0},
	{DestruirFueraDeLaEscena: 0},
	{player: 0},
	{Sólido: 0},
	{plat: 0},
	{mainbg: 0},
	{bgDark: 0},
	{enemy: 0},
	{reward: 0},
	{won: 0}
];

self.InstanceType = {
	player: class extends self.ISpriteInstance {},
	plat: class extends self.ITiledBackgroundInstance {},
	mainbg: class extends self.ITiledBackgroundInstance {},
	bgDark: class extends self.ITiledBackgroundInstance {},
	enemy: class extends self.ISpriteInstance {},
	reward: class extends self.ISpriteInstance {},
	won: class extends self.ISpriteInstance {}
}