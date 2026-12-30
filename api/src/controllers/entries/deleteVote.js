import deleteVoteModel from "../../models/entries/deleteVoteModel.js";

const deleteVote = async (req, res, next) => {
  try {
    const { id: entryId } = req.params;
    const userId = req.user.id;

    const totalVotes = await deleteVoteModel(entryId, userId);

    res.send({
      status: "ok",
      message: "Voto eliminado correctamente",
      data: { totalVotes },
    });
  } catch (err) {
    next(err);
  }
};

export default deleteVote;
