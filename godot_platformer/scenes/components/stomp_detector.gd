## Reusable component: detects when the player stomps on this enemy from above.
##
## BEST PRACTICE: Use composition with small, reusable components.
## Attach this as a child of any enemy to make it "stompable".
## This keeps the enemy script clean — it doesn't need stomp logic.
class_name StompDetector
extends Area2D

## The bounce force applied to the player after a successful stomp.
@export var bounce_force: float = -250.0

func _ready() -> void:
	body_entered.connect(_on_body_entered)


func _on_body_entered(body: Node2D) -> void:
	if body is Player and body.velocity.y > 0.0:
		# Player is falling downward onto this enemy — it's a stomp.
		body.velocity.y = bounce_force

		# Tell the parent enemy it was stomped.
		var parent := get_parent()
		if parent.has_method("stomped"):
			parent.stomped()
