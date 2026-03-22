## Global event bus for decoupled communication between nodes.
##
## BEST PRACTICE: Use a signal bus to avoid tight coupling.
## Instead of NodeA calling NodeB.method(), NodeA emits a signal here,
## and NodeB connects to it. Neither needs to know the other exists.
class_name EventBus
extends Node

## Emitted when the player collects a coin or item.
signal coin_collected(value: int)

## Emitted when the player's health changes.
signal player_health_changed(new_health: int)

## Emitted when the player dies.
signal player_died

## Emitted when requesting a level transition.
signal level_transition_requested(level_path: String)

## Emitted when an enemy is defeated.
signal enemy_defeated(enemy_position: Vector2)
