## Manages global game state: score, lives, level transitions.
##
## BEST PRACTICE: Keep autoloads minimal. This only holds data that
## must persist across scenes. Gameplay logic belongs in scene scripts.
extends Node

var score: int = 0
var lives: int = 3
var current_level: int = 1

func _ready() -> void:
	# Connect to the event bus — autoloads can safely reference each other.
	Events.coin_collected.connect(_on_coin_collected)
	Events.player_died.connect(_on_player_died)
	Events.level_transition_requested.connect(_on_level_transition)


func _on_coin_collected(value: int) -> void:
	score += value


func _on_player_died() -> void:
	lives -= 1
	if lives <= 0:
		_game_over()
	else:
		# Reload the current scene to respawn.
		get_tree().reload_current_scene()


func _on_level_transition(level_path: String) -> void:
	current_level += 1
	get_tree().change_scene_to_file(level_path)


func _game_over() -> void:
	score = 0
	lives = 3
	current_level = 1
	get_tree().change_scene_to_file("res://scenes/levels/level_01.tscn")


func reset() -> void:
	score = 0
	lives = 3
	current_level = 1
