## HUD that displays score and lives, updated via the event bus.
##
## BEST PRACTICE: UI should never reach into game objects directly.
## Connect to signals from the Events bus — fully decoupled.
extends CanvasLayer

@onready var score_label: Label = %ScoreLabel
@onready var lives_label: Label = %LivesLabel

func _ready() -> void:
	Events.coin_collected.connect(_on_coin_collected)
	Events.player_health_changed.connect(_on_health_changed)
	_update_display()


func _on_coin_collected(_value: int) -> void:
	_update_display()


func _on_health_changed(_new_health: int) -> void:
	_update_display()


func _update_display() -> void:
	if score_label:
		score_label.text = "Score: %d" % GameManager.score
	if lives_label:
		lives_label.text = "Lives: %d" % GameManager.lives
