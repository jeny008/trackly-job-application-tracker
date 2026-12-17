import JobApplication from '../models/JobApplication.js';

export async function listJobs(req, res, next) {
  try {
    const { status, search } = req.query;
    const filter = { user: req.user._id };
    if (status && status !== 'All') filter.status = status;
    if (search) filter.$or = [{ company: { $regex: search, $options: 'i' } }, { role: { $regex: search, $options: 'i' } }];
    const jobs = await JobApplication.find(filter).sort({ appliedDate: -1, createdAt: -1 });
    res.json({ jobs, total: jobs.length });
  } catch (e) { next(e); }
}

export async function createJob(req, res, next) {
  try { const job = await JobApplication.create({ ...req.body, user: req.user._id }); res.status(201).json({ job }); }
  catch (e) { next(e); }
}

export async function updateJob(req, res, next) {
  try {
    const allowed = ['company', 'role', 'status', 'appliedDate', 'jobUrl', 'location', 'notes'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const job = await JobApplication.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, updates, { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: 'Application not found.' });
    res.json({ job });
  } catch (e) { next(e); }
}

export async function deleteJob(req, res, next) {
  try {
    const job = await JobApplication.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!job) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted successfully.' });
  } catch (e) { next(e); }
}

export async function stats(req, res, next) {
  try {
    const grouped = await JobApplication.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const counts = { Applied: 0, Interview: 0, Offer: 0, Rejected: 0, Wishlist: 0 };
    grouped.forEach(item => { counts[item._id] = item.count; });
    res.json({ counts, total: Object.values(counts).reduce((a, b) => a + b, 0) });
  } catch (e) { next(e); }
}
