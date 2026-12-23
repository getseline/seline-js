# Seline Node

<a href="https://seline.com"><img width="500" src="https://images.seline.com/seline-boxes.png" alt="Seline" /></a>

[**Seline**](https://seline.com) is a cookieless, lightweight and independent analytics platform designed with privacy in mind. Get insights about your website and product usage without compromising user privacy.

This is a NodeJS library of [Seline analytics](https://seline.com).

```
  npm install @seline-analytics/node
```

Then create a tracking instance using your project token.

```
import { Seline } from '@seline-analytics/node';

const seline = Seline({
  token: 'PROJECT_TOKEN', // Token can be found at Settings - General.
});
```

## Methods

#### track

Track custom events using **seline.track()**. You can pass event name and custom properties.

To attach an event to a visitor, pass **either** `userId` **or** both `ip` and `userAgent`.

With `userId`:

```
seline.track({
  userId: "unique-user-id",
  name: "order: created",
  data: {
    delivery: 'DHL',
    total: 99.99,
  },
});
```

`userId` can be your own user ID set with `setUser` or the visitor ID from `seline.getVisitorId()` in the browser. If no visitor matches it, the event is still recorded but isn't attached to a visitor and no visitor is created.

With `ip` and `userAgent`, Seline finds the visitor or creates a new one. Send the visitor's values, not your server's, because they go through bot filtering:

```
seline.track({
  name: "order: created",
  ip: req.ip, // Express
  userAgent: req.get("user-agent"),
});
```

#### setUser

Populates visitors with custom data and creates a Profile. Great for tracking your authorized users.
```
  seline.setUser({
  userId: "unique-user-id", // userId is a required field
  fields: {
    email: "john@wayne.corp",
    plan: "enterprise",
    credits: 140,
    projects: ["Project A", "Project B"],
  },
});
```
