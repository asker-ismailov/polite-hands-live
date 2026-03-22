## Custom Resource for player tuning values.
##
## BEST PRACTICE: Use Resources for data that designers need to tweak.
## Resources are saved as .tres files and can be edited in the Inspector
## without touching code. Multiple characters can share or override stats.
class_name PlayerStats
extends Resource

@export var max_speed: float = 200.0
@export var acceleration: float = 1500.0
@export var friction: float = 1200.0
@export var jump_force: float = -350.0
@export var gravity_scale: float = 1.0
@export var max_health: int = 3
@export var coyote_time: float = 0.1
@export var jump_buffer_time: float = 0.1
