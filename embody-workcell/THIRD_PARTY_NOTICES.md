# Third-party model assets

The workcell contains the official robot models listed below. The upstream
licenses are included beside the assets. The provenance commits are also recorded
in `assets/SOURCES.json`.

## Franka Research 3 and Franka Hand

- Source: [Google DeepMind MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie)
- Revision: `526cc497b73413ecd990200b926be9357c6e6b26`
- Upstream directories: `franka_fr3` and `franka_emika_panda`
- Local directories: `assets/franka_fr3` and `assets/franka_hand`
- License: Apache License 2.0, reproduced in each local directory.

The FR3 arm uses the upstream mesh geometry, kinematic chain, link inertias,
joint limits, collision geometry, and arm position-actuator settings. The Franka
Hand subtree and its meshes come from the Menagerie Panda model and are attached
to each FR3 flange. Each finger has a position actuator; the controller commands
both fingers together to control aperture. This is a simulation assembly of the
FR3 arm and standard Franka Hand, not a separately validated vendor system model.

## Flexiv Enlight-L and GRAV GN01

- Source: [Flexiv Robotics robot description](https://github.com/flexivrobotics/flexiv_description)
- Revision: `4345ffdffafdd09444564be620d6a577abf906f8`
- Upstream directories: `config/Enlight-L`, `meshes/Enlight-L`, `meshes/Grav`, and the associated URDF macros
- Local directory: `assets/flexiv`
- License: Apache License 2.0, reproduced at `assets/flexiv/LICENSE`.

The builder transcribes the official Enlight-L YAML kinematics, inertias, joint
limits, and GRAV GN01 Xacro link tree into MJCF. The autonomous pair consists of
two Enlight-L arms. It does not substitute a Rizon model or claim to reproduce a
factory dual-arm base assembly.

The original Enlight OBJ files contain multiple objects and materials. MuJoCo's
OBJ importer omits some of their faces. To preserve the complete supplied shape,
the builder exports all triangles to separate STL meshes by material in
`assets/flexiv/derived`. Vertex locations, triangles, and source material colors
are preserved. The unmodified OBJ and MTL files are preserved in the development
repository and are available from the upstream source linked above; the public
website contains only the meshes required by its model.
The GRAV CAD scale is converted from millimeters to meters as specified upstream.

The GN01's mimic joints are expressed with polynomial joint equality constraints.
Small joint armatures, damping, and prototype position servos are added for
stable interactive simulation. These settings do not represent identified motor
or transmission dynamics.

## Workcell and simulation limitations

The table, floor, lab backdrop, fixed assembly fixture, and movable construction
parts are original primitives created by `scripts/build_scene.py` in the
development repository. All four arms
have fixed bases. Robot collision meshes use MuJoCo convex hulls; the fixture is
built from separate collision boxes to preserve its open slot. Adjacent-link
exclusions from the source models are preserved where applicable. The parts have
chosen prototype masses and friction coefficients, not measured material data.

There are 28 arm joints and four independently commanded gripper apertures. The
MJCF additionally includes dependent GN01 linkage coordinates and free-body
coordinates for the five movable parts. Its `nq`, `nv`, and actuator counts should
not be reported as the physical robots' arm degrees of freedom.

The scene supports collision/contact experiments and prototyping. It does not
constitute a calibrated dynamics model, validated collision model, safety
certificate, trained policy, or hardware control interface.
