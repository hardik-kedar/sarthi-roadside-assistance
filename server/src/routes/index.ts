import { Router } from 'express';

import { adminRouter } from '../modules/admin/admin.routes.js';
import { authRouter } from '../modules/auth/auth.routes.js';
import { mechanicRouter } from '../modules/mechanics/mechanic.routes.js';
import { notificationRouter } from '../modules/notifications/notification.routes.js';
import { paymentRouter } from '../modules/payments/payment.routes.js';
import { reviewRouter } from '../modules/reviews/review.routes.js';
import { requestRouter } from '../modules/requests/request.routes.js';
import { sosRouter } from '../modules/sos/sos.routes.js';
import { supportRouter } from '../modules/support/support.routes.js';
import { userRouter } from '../modules/users/user.routes.js';

export const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/mechanics', mechanicRouter);
apiRouter.use('/requests', requestRouter);
apiRouter.use('/sos', sosRouter);
apiRouter.use('/notifications', notificationRouter);
apiRouter.use('/payments', paymentRouter);
apiRouter.use('/reviews', reviewRouter);
apiRouter.use('/support', supportRouter);
apiRouter.use('/admin', adminRouter);
