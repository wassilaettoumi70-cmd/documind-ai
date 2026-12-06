const mongoose = require("mongoose");
const Project = require("../models/Project");
const Document = require("../models/Document");

const COLORS = Project.schema.path("color").enumValues;

function formatProject(project, count = 0) {
  return {
    id: project._id,
    name: project.name,
    color: project.color,
    count,
    createdAt: project.createdAt,
  };
}

// Nafs smiya b 7orouf kbar wla sghar = nafs smiya
function findByName(userId, name) {
  return Project.findOne({ user: userId, name }).collation({ locale: "fr", strength: 2 });
}

// GET /api/projects
async function getProjects(req, res) {
  try {
    const projects = await Project.find({ user: req.user._id }).sort({ createdAt: 1 });

    const counts = await Document.aggregate([
      { $match: { user: req.user._id, project: { $ne: null } } },
      { $group: { _id: "$project", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c.count]));

    res.json({
      projects: projects.map((p) => formatProject(p, countMap.get(String(p._id)) || 0)),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// POST /api/projects
async function createProject(req, res) {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const color = req.body.color || "primary";

    if (!name) {
      return res.status(400).json({ message: "Le nom du projet est obligatoire." });
    }
    if (name.length > 60) {
      return res.status(400).json({ message: "Le nom dépasse 60 caractères." });
    }
    if (!COLORS.includes(color)) {
      return res.status(400).json({ message: "Couleur invalide." });
    }
    if (await findByName(req.user._id, name)) {
      return res.status(409).json({ message: "Un projet avec ce nom existe déjà." });
    }

    const project = await Project.create({ user: req.user._id, name, color });
    res.status(201).json({ project: formatProject(project, 0) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// PATCH /api/projects/:id
async function updateProject(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const project = await Project.findOne({ _id: id, user: req.user._id });
    if (!project) {
      return res.status(404).json({ message: "Projet introuvable." });
    }

    if (req.body.name !== undefined) {
      const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
      if (!name) {
        return res.status(400).json({ message: "Le nom du projet est obligatoire." });
      }
      if (name.length > 60) {
        return res.status(400).json({ message: "Le nom dépasse 60 caractères." });
      }
      const other = await findByName(req.user._id, name);
      if (other && String(other._id) !== String(project._id)) {
        return res.status(409).json({ message: "Un projet avec ce nom existe déjà." });
      }
      project.name = name;
    }

    if (req.body.color !== undefined) {
      if (!COLORS.includes(req.body.color)) {
        return res.status(400).json({ message: "Couleur invalide." });
      }
      project.color = req.body.color;
    }

    await project.save();
    const count = await Document.countDocuments({ user: req.user._id, project: project._id });
    res.json({ project: formatProject(project, count) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// DELETE /api/projects/:id
async function deleteProject(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const project = await Project.findOneAndDelete({ _id: id, user: req.user._id });
    if (!project) {
      return res.status(404).json({ message: "Projet introuvable." });
    }

    // Les documents restent, mais sans projet
    await Document.updateMany(
      { user: req.user._id, project: project._id },
      { project: null }
    );

    res.json({ message: "Projet supprimé." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

module.exports = { getProjects, createProject, updateProject, deleteProject };