# Godot 4.6 Best Practices — 2D Platformer

This guide explains every best practice used in this project so you can apply them to any Godot game.

---

## 1. Static Typing — Always Use It

```gdscript
# BAD — untyped, slower, no autocompletion
var speed = 200
func move(delta):

# GOOD — typed, 3-4x faster compiled, full autocompletion
var speed: float = 200.0
func move(delta: float) -> void:
```

**Why:** Godot 4 compiles typed GDScript significantly faster and catches bugs at write-time instead of runtime.

---

## 2. Scene Composition Over Inheritance

Instead of a deep class hierarchy (`Enemy → PatrolEnemy → FlyingPatrolEnemy`), compose behavior from small reusable scenes:

```
PatrolEnemy (CharacterBody2D)
├── AnimatedSprite2D
├── CollisionShape2D
├── FloorCheck (RayCast2D)       ← detects edges
├── Hitbox (Area2D)              ← damages player on contact
└── StompDetector (Area2D scene) ← reusable "can be stomped" component
```

The `StompDetector` is its own scene/script. Attach it to **any** enemy to make it stompable — no inheritance needed.

**Why:** Composition is more flexible. You can mix and match behaviors without fighting a class tree.

---

## 3. Signal Bus (Event Bus) Pattern

**Problem:** The coin needs to tell the score to increase, but it shouldn't know about the HUD or GameManager.

**Solution:** A global `Events` autoload that holds signals:

```gdscript
# Events autoload (events.gd)
signal coin_collected(value: int)

# Coin script — emits the signal
Events.coin_collected.emit(value)

# GameManager — listens to the signal
Events.coin_collected.connect(_on_coin_collected)

# HUD — also listens (independently!)
Events.coin_collected.connect(_on_coin_collected)
```

**Why:** Nodes don't need references to each other. You can delete the HUD and nothing breaks.

---

## 4. Resources for Data

Use custom `Resource` classes for tuning values:

```gdscript
class_name PlayerStats
extends Resource

@export var max_speed: float = 200.0
@export var jump_force: float = -350.0
```

Save as `.tres` files. Designers edit them in the Inspector without touching code. You can create variants (e.g., `fast_player_stats.tres`, `heavy_player_stats.tres`) and swap them.

**Why:** Separates data from logic. Easy to tweak, easy to create variants.

---

## 5. Input Actions, Never Hardcoded Keys

```gdscript
# BAD — hardcoded, can't rebind, breaks on gamepad
if Input.is_key_pressed(KEY_SPACE):

# GOOD — uses input map, rebindable, works with any device
if Input.is_action_just_pressed("jump"):
```

Define all inputs in `Project → Project Settings → Input Map` (or in `project.godot`).

---

## 6. Unique Node Names (`%NodeName`)

```gdscript
# BAD — fragile, breaks if you reorganize the scene tree
@onready var sprite = $Character/Body/AnimatedSprite2D

# GOOD — works no matter where the node is in the tree
@onready var sprite: AnimatedSprite2D = %AnimatedSprite2D
```

Enable "Access as Unique Name" on a node in the editor (right-click → "Access as Unique Name").

---

## 7. Named Physics Layers

In `project.godot`, name your layers:
- Layer 1: "Player"
- Layer 2: "Enemies"
- Layer 3: "World"
- Layer 4: "Collectibles"

Then set collision layers/masks to specific numbers. This makes it clear **what** collides with **what**.

---

## 8. Coyote Time & Jump Buffering

Two small timers that make platforming feel great:

- **Coyote Time:** After walking off a ledge, you can still jump for ~0.1s. Prevents frustration.
- **Jump Buffering:** If you press jump slightly before landing, it registers when you land. Feels responsive.

Both are implemented with one-shot `Timer` nodes in the player scene.

---

## 9. Project Structure

```
godot_platformer/
├── project.godot              ← Engine config, autoloads, input map
├── scenes/
│   ├── player/                ← Player scene + script together
│   ├── enemies/               ← Each enemy type is its own scene
│   ├── collectibles/          ← Coins, powerups, etc.
│   ├── levels/                ← Level scenes (composition of other scenes)
│   ├── ui/                    ← HUD, menus
│   └── components/            ← Reusable behavior components
├── scripts/
│   ├── autoloads/             ← Global singletons (GameManager, Events)
│   └── resources/             ← Custom Resource classes + .tres files
└── assets/
    ├── sprites/
    ├── audio/
    ├── fonts/
    └── tilesets/
```

**Key rule:** Each scene's script lives next to its `.tscn` file. Shared/global scripts go in `scripts/`.

---

## 10. Keep Autoloads Minimal

Only put things in autoloads that **must** persist across scene changes:
- Score, lives, settings → **yes** (GameManager)
- Global signals → **yes** (Events bus)
- Player movement logic → **no** (belongs in the Player scene)

---

## Quick Reference: Node Types for Common Tasks

| Task | Node Type |
|------|-----------|
| Player/Enemy movement | `CharacterBody2D` |
| Collectibles, triggers, hitboxes | `Area2D` |
| Static platforms, walls | `StaticBody2D` |
| Falling/pushable objects | `RigidBody2D` |
| Edge/wall detection | `RayCast2D` |
| Timed actions | `Timer` (one-shot) |
| UI overlays | `CanvasLayer` |

---

## Next Steps

1. **Add sprites:** Replace the placeholder shapes with actual art in `assets/sprites/`
2. **Build tilemaps:** Create a TileSet resource and paint levels in the TileMapLayer
3. **Add animations:** Set up SpriteFrames for idle, run, jump animations
4. **Add sound:** Use `AudioStreamPlayer2D` for spatial sound effects
5. **Add more enemies:** Duplicate `PatrolEnemy`, change behavior (flying, chasing, etc.)
6. **Add a main menu:** Create a new scene with buttons that call `get_tree().change_scene_to_file()`
