## A simple patrol enemy that walks back and forth.
##
## BEST PRACTICE: Use @export for values designers tweak, and composition
## (child nodes like RayCast2D) instead of writing detection logic in code.
class_name PatrolEnemy
extends CharacterBody2D

@export var speed: float = 60.0
@export var damage: int = 1

## The RayCast checks for edges/walls to reverse direction.
@onready var floor_check: RayCast2D = %FloorCheck
@onready var wall_check: RayCast2D = %WallCheck
@onready var sprite: AnimatedSprite2D = %AnimatedSprite2D

var _direction: float = 1.0
var _gravity: float

func _ready() -> void:
	_gravity = ProjectSettings.get_setting("physics/2d/default_gravity")


func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity.y += _gravity * delta

	velocity.x = _direction * speed
	move_and_slide()

	# Reverse at edges or walls.
	if is_on_floor() and (not floor_check.is_colliding() or wall_check.is_colliding()):
		_flip_direction()


func _flip_direction() -> void:
	_direction *= -1.0
	# Flip raycasts and sprite together.
	floor_check.position.x *= -1.0
	wall_check.scale.x *= -1.0
	if sprite:
		sprite.flip_h = _direction < 0.0


## Called when player stomps this enemy (from Area2D signal).
func stomped() -> void:
	Events.enemy_defeated.emit(global_position)
	queue_free()


## Called when this enemy touches the player (from Area2D signal).
func _on_hitbox_body_entered(body: Node2D) -> void:
	if body is Player:
		body.take_damage(damage)
