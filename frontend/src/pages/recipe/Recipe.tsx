import styles from "./Recipe.module.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../contexts/AuthContext";
import { getRecipe, deleteRecipe } from "../../utils/RecipeAPIHandler";
import {
  createComment,
  getComments,
  deleteComment,
} from "../../utils/CommentAPIHandler";
import Navbar from "../../components/navbar/Navbar";

interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: { name: string; amount: number; unit: string }[];
  instructions: string[];
  createdAt: string;
  updatedAt: string;
  user: { id: number; username: string };
}

interface Comment {
  id: string;
  message: string;
  createdAt: string;
  user: { id: number; username: string };
}

export default function Recipe() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipe = async () => {
      try {
        if (!id) {
          setError("Recipe ID is missing");
          setLoading(false);
          return;
        }
        const data = await getRecipe(id, controller.signal);
        setRecipe(data);
        try {
          const commentData = await getComments(id, controller.signal);
          setComments(commentData);
        } catch (error) {
          console.error("Error fetching comments:", error);
        }
      } catch (error: any) {
        if (error.message === "Axios request canceled") {
          return;
        }
        setError(error.message || "Failed to fetch recipe");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();

    return () => {
      controller.abort();
    };
  }, [id]);

  const handleDeleteRecipe = async () => {
    if (!id || !user || user.id !== recipe?.user.id) {
      return;
    }

    try {
      await deleteRecipe(id);
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "Failed to delete recipe");
    }
  };

  const handleAddComment = async () => {
    if (!id || !user) {
      return;
    }

    try {
      await createComment(id, newComment);
      const commentData = await getComments(id);
      setComments(commentData);
      setNewComment("");
    } catch (error) {
      toast.error((error as any).message || "Failed to add comment");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!id) {
      return;
    }
    try {
      await deleteComment(commentId);
      const commentData = await getComments(id);
      setComments(commentData);
    } catch (error) {
      toast.error((error as any).message || "Failed to delete comment");
      console.error("Error deleting comment:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <p className={styles.loading}>Loading...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <h1 className={styles.errorTitle}>An Error Occurred</h1>
          <p className={styles.errorMessage}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>{recipe.title}</h1>
          <p className={styles.description}>{recipe.description}</p>
        </div>
        <div className={styles.buttonContainer}>
          {user?.id === recipe.user.id && (
            <div className={styles.ownerButtons}>
              <Link to={`/recipe/${id}/edit`} className={styles.recipeLink}>
                Edit
              </Link>
              <button
                onClick={handleDeleteRecipe}
                className={styles.recipeButton + " " + styles.red}
              >
                Delete
              </button>
            </div>
          )}
        </div>
        <div className={styles.recipeInfo}>
          <div className={styles.ingredients}>
            <h2>Ingredients</h2>
            <div className={styles.ingredientList}>
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className={styles.ingredient}>
                  <span className={styles.ingredientName}>
                    {ingredient.name}
                  </span>
                  <span className={styles.ingredientAmount}>
                    {ingredient.amount} {ingredient.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.instructions}>
            <h2>Instructions</h2>
            <div className={styles.instructionList}>
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className={styles.instruction}>
                  <span className={styles.instructionNumber}>
                    Step {index + 1})
                  </span>
                  <span className={styles.instructionText}>{instruction}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.commentContainer}>
          <div className={styles.commentList}>
            <h2>Comments</h2>
            {user && (
              <div className={styles.newCommentSection}>
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => {
                    if (e.target.value === "\n") {
                      handleAddComment();
                      return;
                    }
                    setNewComment(e.target.value);
                  }}
                  className={styles.newComment}
                />
                <button
                  onClick={handleAddComment}
                  className={styles.newCommentButton}
                >
                  Post
                </button>
              </div>
            )}
            {comments.length === 0 ? (
              <p className={styles.noComments}>No comments yet</p>
            ) : (
              <div className={styles.commentListContainer}>
                {comments.map((comment) => (
                  <div key={comment.id} className={styles.comment}>
                    <span className={styles.commentMessage}>
                      {comment.message}
                    </span>
                    <div className={styles.commentInfo}>
                      <span>{comment.user.username}</span>|{" "}
                      <span>
                        {new Date(comment.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </span>
                      {user && user.id === comment.user.id && (
                        <div className={styles.deleteCommentSection}>
                          <span>| </span>
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className={styles.deleteCommentButton}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
