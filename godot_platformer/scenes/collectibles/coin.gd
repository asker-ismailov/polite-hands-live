## A collectible coin that adds to the player's score.
##
## BEST PRACTICE: Use Area2D for collectibles (no physics needed).
## Keep scripts small and focused — this does one thing.
class_name Coin
extends Area2D

@export var value: int = 10

func _on_body_entered(body: Node2D) -> void:
	if body is Player:
		# Emit to the event bus — the coin doesn't need to know about GameManager.
		Events.coin_collected.emit(value)
		queue_free()
