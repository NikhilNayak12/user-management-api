import { users } from "../data/users.js";
import { addUserService, deleteUserService, updateUserService } from "../services/user.service.js";

export const getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
};

export const createUser = (req, res) => {
  const { name, email } = req.body;
  const newUser = addUserService(name, email);
  res.status(201).json({
    success: true,
    data: newUser,
  });
};

export const updateUser = (req, res) => {
    try {
      const { id } = req.params;
      const { name, email } = req.body;

      const updateUser = updateUserService(id, name, email);
      res.status(200).json({
        success: true,
        data: updateUser,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
};

export const deleteUser = (req, res) => {
    try {
      const { id } = req.params;
      const deletedUser = deleteUserService(id);
      res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
};

export const getUserByID = (req, res) => {
  try {
    const { id } = req.body;

    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1)
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    res.status(200).json({
      success: true,
      message: "User found successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
