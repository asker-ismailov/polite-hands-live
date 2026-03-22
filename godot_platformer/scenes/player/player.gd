## Player controller for a 2D platformer.
##
## BEST PRACTICE: Use static typing everywhere (: Type) for performance
## and editor autocompletion. GDScript 4 compiles typed code ~3-4x faster.
class_name Player
extends CharacterBody2D

## Inject stats as a Resource so designers can tweak values in the Inspector.
@export var stats: PlayerStats

## References to child nodes — use @onready to grab them once at startup.
## BEST PRACTICE: Never use get_node() with long paths. Keep references short
## and use @onready or %UniqueNodeName (scene-unique nodes).
@onready var animated_sprite: AnimatedSprite2D = %AnimatedSprite2D
@onready var coyote_timer: Timer = %CoyoteTimer
@onready var jump_buffer_timer: Timer = %JumpBufferTimer
@onready var collision_shape: CollisionShape2D = %CollisionShape2D

var _health: int
var _gravity: float

func _ready() -> void:
	# Fall back to default stats if none assigned in the editor.
	if stats == null:
		stats = preload("res://scripts/resources/default_player_stats.tres")

	_health = stats.max_health
	# BEST PRACTICE: Read the project gravity so it matches physics settings.
	_gravity = ProjectSettings.get_setting("physics/2d/default_gravity") * stats.gravity_scale

	coyote_timer.wait_time = stats.coyote_time
	jump_buffer_timer.wait_time = stats.jump_buffer_time


## BEST PRACTICE: All physics movement goes in _physics_process for consistent behavior.
func _physics_process(delta: float) -> void:
	_apply_gravity(delta)
	_handle_jump()
	_handle_horizontal_movement(delta)
	_update_animation()
	# CharacterBody2D's built-in function — handles collisions automatically.
	move_and_slide()
	_check_floor_state()


func _apply_gravity(delta: float) -> void:
	if not is_on_floor():
		velocity.y += _gravity * delta


func _handle_jump() -> void:
	# Was jump pressed recently? (jump buffering)
	if Input.is_action_just_pressed("jump"):
		jump_buffer_timer.start()

	# Can we jump? Either on floor or within coyote time.
	var can_jump: bool = is_on_floor() or not coyote_timer.is_stopped()

	if can_jump and not jump_buffer_timer.is_stopped():
		velocity.y = stats.jump_force
		coyote_timer.stop()
		jump_buffer_timer.stop()

	# Variable jump height: release early = lower jump.
	if Input.is_action_just_released("jump") and velocity.y < 0.0:
		velocity.y *= 0.5


func _handle_horizontal_movement(delta: float) -> void:
	## BEST PRACTICE: Use Input.get_axis() for clean directional input.
	## It returns -1, 0, or 1 and handles opposing keys automatically.
	var direction: float = Input.get_axis("move_left", "move_right")

	if direction != 0.0:
		velocity.x = move_toward(velocity.x, direction * stats.max_speed, stats.acceleration * delta)
	else:
		velocity.x = move_toward(velocity.x, 0.0, stats.friction * delta)


func _update_animation() -> void:
	if animated_sprite == null:
		return

	if not is_on_floor():
		animated_sprite.play("jump")
	elif absf(velocity.x) > 10.0:
		animated_sprite.play("run")
	else:
		animated_sprite.play("idle")

	# Flip sprite based on direction.
	if velocity.x < 0.0:
		animated_sprite.flip_h = true
	elif velocity.x > 0.0:
		animated_sprite.flip_h = false


func _check_floor_state() -> void:
	# Start coyote timer the frame we leave the ground (not from jumping).
	if not is_on_floor() and coyote_timer.is_stopped() and velocity.y >= 0.0:
		coyote_timer.start()


## Public method for taking damage. Called by enemies/hazards.
func take_damage(amount: int = 1) -> void:
	_health -= amount
	Events.player_health_changed.emit(_health)

	if _health <= 0:
		Events.player_died.emit()
